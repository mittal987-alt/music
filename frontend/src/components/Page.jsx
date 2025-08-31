import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";
import image from "./image.png";
import Player from "./Player";
import SongCard from "./SongCard";
import Songs from "./Songs";
const songs = [
  {
    id: 1,
    title: "Shape of You",
    artist: "Ed Sheeran",
    image: "https://i.scdn.co/image/ab67616d0000b2731234abcd5678efgh",
    url: "https://p.scdn.co/mp3-preview/abcd1234.mp3", // demo url
  },
  {
    id: 2,
    title: "Blinding Lights",
    artist: "The Weeknd",
    image: "https://i.scdn.co/image/ab67616d0000b2735678abcd1234efgh",
    url: "https://p.scdn.co/mp3-preview/efgh5678.mp3",
  },
  {
    id: 3,
    title: "Levitating",
    artist: "Dua Lipa",
    image: "https://i.scdn.co/image/ab67616d0000b27390ab12cd34ef56gh",
    url: "https://p.scdn.co/mp3-preview/ijkl91011.mp3",
  },
];

const Page = () => {
  const [firstName, setFirstName] = useState("");
const [loading, setLoading] = useState(true); // avoid content flash before redirect

  
  const navigate = useNavigate();
  // In your logout handler (for example, in Page.jsx)
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("firstName");
  window.location.href = "/login"; // or use navigate("/login")
};

  useEffect(() => {
    
    const token = localStorage.getItem("token");
      if (!token) {
      navigate("/login", { replace: true }); // redirect unauthenticated users
    } else {
      const storedFirstName = localStorage.getItem("firstName");
      if (storedFirstName) setFirstName(storedFirstName);
    }

    setLoading(false);
  }, [navigate]);

  if (loading) return null; // prevent UI flicker

   
  return (
    <div>
   
      {/* Navbar */}
      <div className="navbar-container">
        <nav className="navbar navbar-expand-lg bg-gray fixed-top">
          <div className="container-fluid">
            <a className="navbar-brand text-white" href="#">
              WaveBeat
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                <li className="nav-item">
                  <a className="nav-link active text-white" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="/liked">
                    Liked Songs
                  </a>
                </li>
              </ul>

              {/* Search Bar */}
              <form
                className="d-flex mx-auto"
                style={{ maxWidth: "400px", width: "100%" }}
                role="search"
              >
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="What you want to play"
                  aria-label="Search"
                />
                <button className="btn btn-outline-success" type="submit">
                  Browse
                </button>
              </form>

              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a
                    className="nav-link text-white"
                    href="/premium"
                    style={{
                      background: "red",
                      borderRadius: "6px",
                      padding: "6px 16px",
                      marginRight: "8px",
                    }}
                  >
                    Explore Premium
                  </a>
                  
                </li>

                  <li className="nav-item">
                  <a
                    className="nav-link text-white"
                    href="/upload"
                    style={{
                      background: "green",
                      borderRadius: "6px",
                      padding: "6px 16px",
                      marginRight: "8px",
                    }}
                  >
                   upload song
                  </a>
                  
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="/login"></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link text-white" href="/signup"></a>
                </li>
                <li className="nav-item"></li>
              </ul>
            </div>
          </div>
        </nav>
      </div>

      {/* Page Layout */}
      <div
        className="d-flex"
        style={{ background: "#000", minHeight: "100vh", paddingTop: "56px" }}
      >
        {/* Sidebar */}
        <div
          className="side-bar"
          style={{
            position: "fixed",
            top: "56px",
            left: 0,
            height: "calc(100vh - 56px)",
            width: "20%",
            background: "#1f1f1f",
          }}
        >
          <a
            href="/"
            className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
          >
            Home
          </a>

          <div style={{ position: "absolute", bottom: "20px", width: "90%" }}>
            <div className="dropdown">
              <a
                href="#"
                className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img
                  src={image}
                  alt="profile"
                  width="32"
                  height="32"
                  className="rounded-circle me-2"
                />
                <strong>{firstName ? firstName : "User"}</strong>
              </a>

              <ul className="dropdown-menu dropdown-menu-dark text-small shadow">
                <li>
                  <a className="dropdown-item" href="">
                    account
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/premium">
                    upgrade to premium
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Profile
                  </a>
                </li>
                <a className="dropdown-item" href="/login">
                  settings
                </a>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
            
  <a className="dropdown-item" href="#" onClick={handleLogout}>
    Sign out
  </a>

                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Main Area */}


        <div
          className="main-area"
          style={{
            marginLeft: "20%",
            width: "80%",
            background: "#000",
            minHeight: "calc(100vh - 56px)",
          }}
        >
          <div className="flex-grow-1 p-3">
            {/* Carousel */}
            <div
              id="carouselExampleAutoplaying"
              className="carousel slide mb-4"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={image}
                    className="d-block w-100"
                    alt="..."
                    style={{ height: "300px" }}
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={image}
                    className="d-block w-100"
                    alt="..."
                    style={{ height: "300px" }}
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={image}
                    className="d-block w-100"
                    alt="..."
                    style={{ height: "300px" }}
                  />
                </div>
              </div>

              {/* Carousel Controls */}
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>

            {/* Main Content (cards remain same) */}
            <div
              className="main-content"
              style={{ background: "#1f1f1f", color: "#fff" }}
            >
              <div className="cards">
                <h2>Recommended For You </h2>
                <h4>music</h4>
                <div className="row">
                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      Some representative placeholder content for the three
                      columns of text below the carousel. This is the first
                      column.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>

                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      Another exciting bit of representative placeholder content.
                      This time, we've moved on to the second column.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>

      <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#fff" }}>Trending Songs</h2>
      {songs.map((song) => (
        <SongCard key={song.id} song={song} />
      ))}
    </div> 
   
                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      And lastly this, the third column of representative
                      placeholder content.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>
                </div>
                <br />
                <h4>podcast</h4>
                <div className="row">
                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      Some representative placeholder content for the three
                      columns of text below the carousel. This is the first
                      column.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>

                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      Another exciting bit of representative placeholder content.
                      This time, we've moved on to the second column.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>

                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      And lastly this, the third column of representative
                      placeholder content.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>
                </div>
                <br />
                <h4>podcast</h4>
                <div className="row">
                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      Some representative placeholder content for the three
                      columns of text below the carousel. This is the first
                      column.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>

                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      Another exciting bit of representative placeholder content.
                      This time, we've moved on to the second column.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>

                  <div className="col-lg-4">
                    <svg
                      aria-label="Placeholder"
                      className="bd-placeholder-img rounded-circle"
                      height="140"
                      width="140"
                      role="img"
                      preserveAspectRatio="xMidYMid slice"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <title>Placeholder</title>
                      <rect
                        width="100%"
                        height="100%"
                        fill="var(--bs-secondary-color)"
                      ></rect>
                    </svg>
                    <h2 className="fw-normal">Heading</h2>
                    <p>
                      And lastly this, the third column of representative
                      placeholder content.
                    </p>
                    <p>
                      <a className="btn btn-secondary" href="#">
                        View details »
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="footer footer-fixed">
          <p className="text-center mb-0">
            © 2023 WaveBeat. All rights reserved.
          </p>
        </div>
      </footer>

      <Player/>
    </div>
  );
};

export default Page;