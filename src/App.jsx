import React from "react";
import logo from "./img/logo.png";
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import "boxicons";

import Home from "./Pages/Home.jsx";
import News from "./Pages/News.jsx";
import Podcast from "./Pages/Podcasts.jsx";
import Resources from "./Pages/Resources.jsx";

const App = () => {
  const mennu = () => {
    const nright = document.getElementById("nvc");
    nright.classList.add("nvcent");
  };

  const yop = () => {
    const nright = document.getElementById("nvc");
    nright.classList.remove("nvcent");
  };

  return (
    <BrowserRouter>
      <div className="Navbar">
        <p className="top-bar">
          Subscribe to our Newsletter For New & Latest Blogs and Resources{" "}
          <span>&#8599;</span>
        </p>

        <div className="navbar">
          <div className="container">
            <div className="nvbr">
              <div className="navbar_left">
                <Link to="/home">
                  <img src={logo} alt="FutureTech Logo" />
                  <h1>FutureTech</h1>
                </Link>
              </div>

              <div className="navbar_center" id="nvc">
                <button className="yop" onClick={yop}>
                  <box-icon name="x" color="#ffffff"></box-icon>
                </button>

                <NavLink
                  to="/home"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/news"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  News
                </NavLink>

                <NavLink
                  to="/podcasts"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Podcasts
                </NavLink>

                <NavLink
                  to="/resources"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Resources
                </NavLink>
              </div>

              <div className="navbar_right">
                <button>Contact Us</button>
              </div>

              <button className="menu" onClick={mennu}>
                <box-icon
                  name="menu-alt-right"
                  color="#ffffff"
                ></box-icon>
              </button>
            </div>
          </div>
        </div>

    
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/podcasts" element={<Podcast />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
