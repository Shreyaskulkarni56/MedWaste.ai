import cv2
import torch
from ultralytics import YOLO
import os
import sys

# Get absolute path to the model relative to this script
# Assumes structure:
# MedWaste-Guardian/
#   backend/models/yolov8_medical_waste_best.pt
#   WasteClassification/webcamtest.py
current_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(current_dir, "..", "backend", "models", "yolov8_medical_waste_best.pt")
model_path = os.path.abspath(model_path)

# Check if model exists
if not os.path.exists(model_path):
    print(f"Error: Model not found at {model_path}")
    print("Please check if the model file exists in 'backend/models/'.")
    sys.exit(1)

# Load the trained YOLOv8 model
try:
    print(f"Loading model from: {model_path}")
    model = YOLO(model_path)
except Exception as e:
    print(f"Error loading model: {e}")
    sys.exit(1)

# Initialize webcam (0 = default webcam, change if using an external camera)
cap = cv2.VideoCapture(0)

# Check if webcam opened successfully
if not cap.isOpened():
    print("Error: Could not open default webcam (index 0).")
    print("Make sure your webcam is connected and not used by another application.")
    sys.exit(1)

# Set webcam width and height
cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)

print("Webcam started successfully.")
print("Press 'q' to exit the window.")

try:
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            print("Failed to grab frame.")
            break

        # Run YOLOv8 inference on the frame
        # verbose=False reduces log spam
        results = model(frame, conf=0.5, verbose=False)

        # Process results
        if results:
            # results is a list, we take the first one for the single frame
            result = results[0]
            # Plot the results on the frame
            frame_with_boxes = result.plot()
            
            # Display the frame
            cv2.imshow("YOLOv8 Webcam Detection", frame_with_boxes)
        else:
            cv2.imshow("YOLOv8 Webcam Detection", frame)

        # Press 'q' to exit
        if cv2.waitKey(1) & 0xFF == ord("q"):
            print("Exiting...")
            break
except KeyboardInterrupt:
    print("Interrupted by user.")
except Exception as e:
    print(f"An error occurred during execution: {e}")
finally:
    # Release resources
    cap.release()
    cv2.destroyAllWindows()
    print("Resources released.")
