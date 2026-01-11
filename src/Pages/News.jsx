import "./News.css";

const News = () => {
  return (
    <div className="news">
      {/* HEADER */}
      <section className="news-hero">
        <h1>Latest Tech News</h1>
        <p>
          AI, Web3, Cybersecurity va Startup olamidagi eng so‘nggi yangiliklar
        </p>
      </section>

      {/* FILTERS */}
      <section className="news-filters">
        <button className="active">All</button>
        <button>AI</button>
        <button>Web3</button>
        <button>Cybersecurity</button>
        <button>Startups</button>
      </section>

      {/* NEWS LIST */}
      <section className="news-list">
        <div className="news-card">
          <span className="news-tag">AI</span>
          <h3>OpenAI launches next-gen reasoning model</h3>
          <p>
            Yangi model murakkab masalalarni tez va aniq yechish imkonini beradi...
          </p>
          <div className="news-footer">
            <span>Jan 2026</span>
            <a href="#">Read more →</a>
          </div>
        </div>

        <div className="news-card">
          <span className="news-tag">Startups</span>
          <h3>AI startup raises $50M in Series B</h3>
          <p>
            Startup yangi AI platformasini global bozorda kengaytirishni
            rejalashtirmoqda...
          </p>
          <div className="news-footer">
            <span>Jan 2026</span>
            <a href="#">Read more →</a>
          </div>
        </div>

        <div className="news-card">
          <span className="news-tag">Cybersecurity</span>
          <h3>Major security update released for cloud systems</h3>
          <p>
            Cloud infratuzilmalari uchun muhim xavfsizlik yangilanishi e’lon qilindi...
          </p>
          <div className="news-footer">
            <span>Jan 2026</span>
            <a href="#">Read more →</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;
