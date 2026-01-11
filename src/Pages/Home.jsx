import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <h1>Exploring the Future of Technology Today</h1>
        <p>
          AI, Web3, Cybersecurity va Startups bo‘yicha eng so‘nggi yangiliklar
          va resurslar
        </p>
        <div className="hero-buttons">
          <button   onClick={() => window.open("", "_blank")}>
            Explore Resources
            <div id="clip">
              <div id="leftTop" class="corner"></div>
              <div id="rightBottom" class="corner"></div>
              <div id="rightTop" class="corner"></div>
              <div id="leftBottom" class="corner"></div>
            </div>
            <span id="rightArrow" class="arrow"></span>
            <span id="leftArrow" class="arrow"></span>
          </button>
             <button>
           Subscribe Newsletter
            <div id="clip">
              <div id="leftTop" class="corner"></div>
              <div id="rightBottom" class="corner"></div>
              <div id="rightTop" class="corner"></div>
              <div id="leftBottom" class="corner"></div>
            </div>
            <span id="rightArrow" class="arrow"></span>
            <span id="leftArrow" class="arrow"></span>
          </button>
        </div>
      </section>

      {/* FEATURED TOPICS */}
      <section className="topics">
        <h2>Featured Topics</h2>
        <div className="topics-grid">
          <div className="topic-card"> <p>🤖 Artificial Intelligence</p></div>
          <div className="topic-card"><p>🌐  Web3 & Blockchain</p></div>
          <div className="topic-card"><p>🔐 Cybersecurity</p></div>
          <div className="topic-card"><p>🚀 Startups & Innovation</p></div>
        </div>
      </section>

      {/* LATEST CONTENT */}
      <section className="latest">
        <h2>Latest From FutureTech</h2>
        <div className="latest-grid">
          <div className="latest-card">
            <span className="tag">News</span>
            <h3>OpenAI introduces next-gen AI models</h3>
            <p>AI industry yana katta sakrash qildi...</p>
          </div>

          <div className="latest-card">
            <span className="tag">Podcast</span>
            <h3>Future of AI with Startup Founders</h3>
            <p>AI startaplar kelajagi haqida suhbat...</p>
          </div>

          <div className="latest-card">
            <span className="tag">Blog</span>
            <h3>Top 10 AI Tools in 2025</h3>
            <p>Produktivlikni oshiradigan eng zo‘r AI tool’lar...</p>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Stay Ahead of the Future</h2>
        <p>Eng yangi tech yangiliklar har hafta emailingizga</p>
        <div className="kotta-button">
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            {/* <button>Subscribe</button> */}
            <div class="container">
              <a href="#" class="button type--C">
                <div class="button__line"></div>
                <div class="button__line"></div>
                <span class="button__text">ENTRY</span>
                <div class="button__drow1"></div>
                <div class="button__drow2"></div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
