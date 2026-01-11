import "./Resources.css";

const Resources = () => {
  return (
    <div className="resources">
      {/* HERO */}
      <section className="resources-hero">
        <h1>Tech Resources</h1>
        <p>Texnologiya o‘rganish va build qilish uchun foydali materiallar</p>
      </section>

      {/* RESOURCES GRID */}
      <section className="resources-list">
        <div className="resource-card">
          <span className="resource-tag">AI</span>
          <h3>AI Tools Collection</h3>
          <p>Eng mashhur va foydali AI tool’lar ro‘yxati.</p>
          <a href="#">Explore →</a>
        </div>

        <div className="resource-card">
          <span className="resource-tag">Guide</span>
          <h3>Build SaaS in 2026</h3>
          <p>0 dan production’gacha SaaS yaratish bo‘yicha qo‘llanma.</p>
          <a href="#">Read Guide →</a>
        </div>

        <div className="resource-card">
          <span className="resource-tag">Security</span>
          <h3>Cybersecurity Checklist</h3>
          <p>Web va cloud loyihalar uchun xavfsizlik checklist.</p>
          <a href="#">Download →</a>
        </div>

        <div className="resource-card">
          <span className="resource-tag">Dev</span>
          <h3>Developer Tools</h3>
          <p>Frontend va backend uchun eng yaxshi dev tool’lar.</p>
          <a href="#">View Tools →</a>
        </div>
      </section>
    </div>
  );
};

export default Resources;
