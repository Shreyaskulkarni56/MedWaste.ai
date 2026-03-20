from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from llama_index.llms.huggingface import HuggingFaceLLM
from llama_index.embeddings.huggingface import HuggingFaceEmbedding
from llama_index.core import Settings, StorageContext, load_index_from_storage
import numpy as np
import cv2
from ultralytics import YOLO
import speech_recognition as sr
import ffmpeg 
import os
import requests
import base64
from io import BytesIO
from gtts import gTTS
from deep_translator import GoogleTranslator

# === Helper Function for Translation ===
def translate_text(text, target_lang):
    if target_lang == 'en' or not text:
        return text
    try:
        return GoogleTranslator(source='auto', target=target_lang).translate(text)
    except Exception as e:
        print(f"Translation Error: {e}")
        return text # Fallback to original text

# === Flask App Setup ===
app = Flask(__name__, template_folder="templates", static_folder="static")
CORS(app)

# === Embedding Model (MiniLM - fast & light) ===
embed_model = HuggingFaceEmbedding(model_name="sentence-transformers/all-MiniLM-L6-v2")
Settings.embed_model = embed_model

# === LLM (Meta LLaMA-3.2-1B-Instruct) ===
model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-3.2-1B-Instruct",
    torch_dtype=torch.float32,
    device_map="cpu"
)
tokenizer = AutoTokenizer.from_pretrained("meta-llama/Llama-3.2-1B-Instruct")

Settings.llm = HuggingFaceLLM(
    model=model,
    tokenizer=tokenizer,
    context_window=2048,
    max_new_tokens=128,
    generate_kwargs={"temperature": 0.5, "do_sample": True},
)

# === Load LlamaIndex RAG Index ===
try:
    storage_context = StorageContext.from_defaults(persist_dir="./medwaste_index")
    index = load_index_from_storage(storage_context)
    print("✅ RAG index loaded successfully.")
except Exception as e:
    print(f"❌ Error loading RAG index: {e}")

# === Load YOLOv8 Model ===
try:
    yolo_model = YOLO("backend/models/yolov8_medical_waste_best.pt")
    print("✅ YOLO model loaded successfully.")
except Exception as e:
    print(f"❌ Error loading YOLO model: {e}")

# === Truncate Long Input Text ===
def truncate_text(text, max_tokens=200):
    tokens = tokenizer.tokenize(text)
    tokens = tokens[:max_tokens]
    return tokenizer.convert_tokens_to_string               (tokens)

# === Routes ===
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/query", methods=["POST"])
def query():
    try:
        data = request.get_json()
        user_query = data.get("query", "").strip()
        if not user_query:
            return jsonify({"error": "No query provided"}), 400

        user_query = truncate_text(user_query)
        lang = data.get("language", "en") # Extract language from frontend

        query_engine = index.as_query_engine(similarity_top_k=1)
        response = query_engine.query(user_query)
        response_text = str(response)

        # Translate output
        translated_response = translate_text(response_text, lang)

        return jsonify({"response": translated_response, "raw_response": response_text})
    except Exception as e:
        return jsonify({"error": f"Query failed: {str(e)}"}), 500

@app.route("/predict/image", methods=["POST"])
def predict_image():
    try:
        image_file = request.files.get("image")
        if not image_file:
            return jsonify({"error": "No image provided"}), 400

        img_bytes = np.frombuffer(image_file.read(), np.uint8)
        img = cv2.imdecode(img_bytes, cv2.IMREAD_COLOR)
        results = yolo_model.predict(img)

        if results and len(results) > 0:
            output = []
            class_names = yolo_model.names  # YOLO class labels

            box = results[0].boxes[0]
            x1, y1, x2, y2 = box.xyxy[0].tolist()
            cls_id = int(box.cls[0])
            label = class_names[cls_id]
            conf = float(box.conf[0])

            output.append({
                "label": label,
                "confidence": round(conf, 2),
                "bbox": [x1, y1, x2, y2]
            })

            # Direct RAG query instead of HTTP request to self
            try:
                rag_query = f"How to dispose {label} in biomedical waste?"
                rag_query = truncate_text(rag_query)
                query_engine = index.as_query_engine(similarity_top_k=1)
                response = query_engine.query(rag_query)
                disposal_guidance = str(response)
            except Exception as e:
                print(f"RAG detailed error: {e}")
                disposal_guidance = "No disposal guidance found (RAG error)."

            lang = request.form.get("language", "en") # Extract language 
            translated_guidance = translate_text(disposal_guidance, lang)
            # We don't necessarily want to translate labels returned by YOLO to maintain technical accuracy,
            # but you can translate guidance.

            return jsonify({
                "classification": output,  
                "disposal_guidance": translated_guidance,
                "raw_guidance": disposal_guidance
            })
        else:
            return jsonify({"classification": "No object detected"})

    except Exception as e:
        return jsonify({"error": f"Image prediction failed: {str(e)}"}), 500

@app.route("/predict/speech", methods=["POST"])
def predict_speech():
    try:
        audio_file = request.files.get("audio")
        if not audio_file:
            return jsonify({"error": "No audio provided"}), 400

        webm_path = "temp_audio.webm"
        wav_path = "temp_audio.wav"
        
        # Read file contents and ensure it's not 0 bytes
        file_bytes = audio_file.read()
        print(f"Received audio file of size: {len(file_bytes)} bytes")
        if len(file_bytes) == 0:
            return jsonify({"error": "Received empty audio file"}), 400
            
        with open(webm_path, 'wb') as f:
            f.write(file_bytes)

        import ffmpeg
        try:
            (
                ffmpeg.input(webm_path)
                .output(wav_path, format="wav", ar="16000", ac="1")
                .run(overwrite_output=True, capture_stdout=True, capture_stderr=True)
            )
        except ffmpeg.Error as e:
            stderr_output = e.stderr.decode() if e.stderr else "Unknown ffmpeg error"
            print(f"FFMPEG ERROR: {stderr_output}")
            return jsonify({"error": f"FFMPEG Error: {stderr_output}"}), 500

        recognizer = sr.Recognizer()
        with sr.AudioFile(wav_path) as source:
            audio = recognizer.record(source)

        try:
            text = recognizer.recognize_google(audio)
        except sr.UnknownValueError:
            return jsonify({"error": "No speech detected in the audio. Please speak clearly and try again."}), 400
        except sr.RequestError as e:
            return jsonify({"error": f"Speech recognition service error: {e}"}), 502

        return jsonify({"response": text})
    except Exception as e:
        return jsonify({"error": f"Audio processing failed: {str(e)}"}), 500
    finally:
        # Save a debug copy so the user can verify their microphone is working
        import shutil
        if os.path.exists(wav_path):
            try:
                shutil.copy(wav_path, "debug_last_audio.wav")
            except:
                pass
                
        # Cleanup temp files
        for f in [webm_path, wav_path]:
            if os.path.exists(f):
                try:
                    os.remove(f)
                except:
                    pass

@app.route("/synthesize_speech", methods=["POST"])
def synthesize_speech():
    """Isolated endpoint exactly for text-to-speech, without touching other logic."""
    try:
        data = request.get_json()
        text = data.get("text", "")
        lang = data.get("language", "en") # 'en', 'hi', or 'kn'

        if not text:
            return jsonify({"error": "No text provided"}), 400

        # Mapping 'kn' to 'kn' and 'hi' to 'hi' as gTTS uses standard 2-letter codes.
        # Fallback to 'en' if the language is unsupported.
        try:
            tts = gTTS(text=text, lang=lang)
        except ValueError:
            # If gTTS throws error for language, fallback to english
            tts = gTTS(text=text, lang='en')

        # Save to memory instead of writing to disk to avoid I/O bottlenecks
        fp = BytesIO()
        tts.write_to_fp(fp)
        fp.seek(0)
        
        # Convert to base64 so it can be easily sent to the React frontend
        encoded_audio = base64.b64encode(fp.read()).decode("utf-8")
        
        return jsonify({"audio": encoded_audio})
    except Exception as e:
        print(f"Speech Synthesis Error: {e}")
        return jsonify({"error": f"TTS failed: {str(e)}"}), 500

if __name__ == "__main__":
    app.run(debug=True, threaded=True)
