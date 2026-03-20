export default function Developers() {
  const team = [
    {
      name: "Shreyas Kulkarni",
      role: "AI & Full-Stack Engineer",
      bio: "Spearheaded the integration of YOLOv8 Computer Vision and Natural Language Processing pipelines. Passionate about building scalable UI/UX architectures and leveraging advanced neural networks for sustainable healthcare solutions."
    },
    {
      name: "Varsha.S",
      role: "Data Engineer",
      bio: "Designed and optimized the robust data storage and server-side logic powering the application. Ensures high availability, secure handling of medical data, and seamless API integrations."
    },
    {
      name: "Varshitha.V",
      role: "Full-Stack Engineer",
      bio: "Focused on training and fine-tuning the underlying neural networks. Curates massive datasets of biomedical waste to ensure the Vision model achieves maximum precision and recall in real-time."
    },
    // {
    //   name: "[Developer 4 Name]",
    //   role: "UI/UX Designer & Frontend Integrator",
    //   bio: "Crafted the seamless interfaces and responsive interactions. Translates complex AI outputs into actionable, user-friendly dashboards tailored explicitly for healthcare professionals."
    // }
  ];

  return (
    <div className="developers-page fade-in-up">
      <div className="dev-header">
        <h1 className="hero-title" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
          Meet the <span className="text-gradient">Developers</span>
        </h1>
        <p className="hero-subtitle" style={{ margin: '0 auto 3rem auto' }}>
          The core team behind the MedWaste Guardian neural sorting engine.
        </p>
      </div>

      <div className="dev-profiles-grid" style={{ maxWidth: '1200px', width: '100%', padding: '0 2rem' }}>
        {team.map((member, index) => (
          <div key={index} className="glow-card dev-card">
            <div className="dev-avatar-placeholder">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </div>
            <h3 className="dev-name">{member.name}</h3>
            <p className="dev-role">{member.role}</p>
            <div className="dev-bio">
              {member.bio}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
