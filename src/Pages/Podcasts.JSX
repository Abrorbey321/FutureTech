import "./Podcasts.css";

const Podcast = () => {
  return (
    <div className="podcast">
      {/* HERO */}
      <section className="podcast-hero">
        <h1>FutureTech Podcasts</h1>
        <p>
          Texnologiya kelajagini yaratayotgan insonlar bilan real suhbatlar
        </p>
      </section>

      {/* PODCAST LIST */}
      <section className="podcast-list">
        <div className="podcast-card">
          <div className="podcast-image">
            <span>🎧</span>
          </div>

          <div className="podcast-content">
            <span className="podcast-tag">AI</span>
            <h3>The Future of Artificial Intelligence</h3>
            <p>
              AI qanday rivojlanmoqda va biznesga qanday ta’sir ko‘rsatmoqda —
              ekspertlar bilan suhbat.
            </p>

            <div className="podcast-footer">
              <span>Episode 12 • 32 min</span>
              <audio controls>
                <source src="" type="audio/mpeg" />
              </audio>
            </div>
          </div>
        </div>

        <div className="podcast-card">
          <div className="podcast-image">
            <span>🎙</span>
          </div>

          <div className="podcast-content">
            <span className="podcast-tag">Startups</span>
            <h3>Building a Startup in 2026</h3>
            <p>
              Founderlar qanday xatolar qiladi va qanday qilib tez o‘sish mumkin.
            </p>

            <div className="podcast-footer">
              <span>Episode 11 • 28 min</span>
              <audio controls>
                <source src="" type="audio/mpeg" />
              </audio>
            </div>
          </div>
        </div>

        <div className="podcast-card">
          <div className="podcast-image">
            <span>🚀</span>
          </div>

          <div className="podcast-content">
            <span className="podcast-tag">Web3</span>
            <h3>Web3: Hype or the Future?</h3>
            <p>
              Blockchain va decentralizatsiya haqiqatan kelajakmi yoki yo‘qmi?
            </p>

            <div className="podcast-footer">
              <span>Episode 10 • 35 min</span>
              <audio controls>
                <source src="" type="audio/mpeg" />
              </audio>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Podcast;
