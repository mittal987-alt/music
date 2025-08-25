import React from "react";
import "./signup.css";
import image from "./image.png";

const Home = () => {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-left">
          <h2 className="brand">WaveBeat</h2>
          <a href="/page" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Liked Songs</a>
        </div>

        <div className="navbar-center">
          <input
            type="text"
            className="search-bar"
            placeholder="Search for songs, artists..."
          />
          <button className="btn browse-btn">Browse</button>
        </div>

        <div className="navbar-right">
          <a href="/premium" className="btn premium-btn">Explore Premium</a>
          <a href="/login" className="nav-link">Login</a>
          <a href="/signup" className="nav-link">New User</a>
        </div>
      </nav>

      <div className="layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <a href="/page" className="sidebar-item"> Home</a>
          <a href="#" className="sidebar-item"> Liked Songs</a>

          <div className="sidebar-footer">
            <div className="profile">
              <img
                src="https://github.com/mdo.png"
                alt="profile"
                className="profile-pic"
              />
              <span>new user</span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Carousel */}
          <div className="carousel">
            <img src={image} alt="banner" className="carousel-img" />
            <div className="carousel-overlay">
              <h1>Feel The Beat 🎶</h1>
              <p>Your daily mix of top songs & podcasts.</p>
              <button className="btn browse-btn">Play Now</button>
            </div>
          </div>

          {/* Recommended Section */}
          <section className="section">
            <h2>Recommended For You</h2>
            <div className="card-grid">
              {[ "Top Hits", "Chill Vibes", "Workout Mix" ].map((title, i) => (
                <div className="card" key={i}>
                  <img src={image} alt={title} className="card-img" />
                  <div className="play-btn"></div>
                  <h3>{title}</h3>
                  <p>Enjoy the {title.toLowerCase()} now.</p>
                </div>
              ))}
            </div>
          </section>

          {/* Podcasts Section */}
          <section className="section">
            <h2>Podcasts</h2>
            <div className="card-grid">
              {[ "Daily Talks", "Motivation", "Tech World" ].map((title, i) => (
                <div className="card" key={i}>
                  <img src={image} alt={title} className="card-img" />
                  <div className="play-btn"></div>
                  <h3>{title}</h3>
                  <p>Listen to {title.toLowerCase()} now.</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 WaveBeat. All rights reserved.</p>
      </footer>
    </>
  );
};

export default Home;

