import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Header.css";
import logo from "../assets/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

import { useState } from "react";



export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleScroll(e, id) {
    e.preventDefault();

    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        const section = document.getElementById(id);
        section?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const section = document.getElementById(id);
      section?.scrollIntoView({ behavior: "smooth" });
    }
  }


 const [open,setOpen] = useState(false);

  function handleRoute(e, rota) {
    e.preventDefault();
    navigate(rota);
  }

  return (
    <header data-aos="fade-down">
      <div className="logomarca">
        <a href="#home" onClick={(e) => handleScroll(e, "home")}>
          <img src={logo} alt="logo" />
        </a>
      </div>

      <div className="menu-desktop">
        <ul>
          <li>
            <a href="#home" onClick={(e) => handleScroll(e, "home")}>Home</a>
          </li>

          <li>
            <a href="/sobre" onClick={(e) => handleRoute(e, "/sobre")}>Sobre</a>
          </li>

          <li>
            <a href="#servicos" onClick={(e) => handleScroll(e, "servicos")}>Serviços</a>
          </li>

          <li>
            <a href="#portifolio" onClick={(e) => handleScroll(e, "portifolio")}>Portifólio</a>
          </li>

          <li>
            <a href="#contato" onClick={(e) => handleScroll(e, "contato")}>Contato</a>
          </li>

          <li>
            <a href="/blog" onClick={(e) => handleRoute(e, "/blog")}>Blog</a>
          </li>
        </ul>
      </div>


     <div className={`menu-mobile ${open ? "open" : ""}`}>

  <div
    className="btn-mobile"
    style={{ fontSize:"45px", cursor:"pointer", color:"white", zIndex:"9999" }}
    onClick={() => setOpen(!open)}
  >
    <FontAwesomeIcon icon={faBars} />
  </div>

  <ul>
    <li>
      <a href="/" onClick={(e) => handleScroll(e, "home")}>Home</a>
    </li>

    <li>
      <a href="/sobre" onClick={(e) => handleRoute(e, "/sobre")}>Sobre</a>
    </li>

    <li>
      <a href="servicos" onClick={(e) => handleScroll(e, "servicos")}>Serviços</a>
    </li>

    <li>
      <a href="portifolio" onClick={(e) => handleScroll(e, "portifolio")}>Portifólio</a>
    </li>

    <li>
      <a href="contato" onClick={(e) => handleScroll(e, "contato")}>Contato</a>
    </li>

    <li>
      <a href="/blog" onClick={(e) => handleRoute(e, "/blog")}>Blog</a>
    </li>
  </ul>

</div>
    </header>
  );
}
