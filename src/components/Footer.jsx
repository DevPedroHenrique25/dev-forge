import React from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt
} from "react-icons/fa";

import "./Footer.css";

export default function Footer() {
    const anoAtual = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* === COLUNA 1 | LOGO + DESCRIÇÃO === */}
        <div className="footer-col">
          <h2 className="footer-logo">DevForge</h2>
          <p>
            Desenvolvemos soluções digitais inovadoras para impulsionar o
            crescimento do seu negócio no mundo conectado.
          </p>
        </div>

        {/* === COLUNA 2 | LINKS RÁPIDOS === */}
        <div className="footer-col">
          <h3>Links Rápidos</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/sobre">Sobre Nós</Link></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#portfolio">Portfólio</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        {/* === COLUNA 3 | SERVIÇOS === */}
        <div className="footer-col">
          <h3>Serviços</h3>
          <ul>
            <li>Desenvolvimento Web</li>
            <li>Aplicativos Mobile</li>
            <li>Sistemas Corporativos</li>
            <li>Consultoria Tech</li>
            <li>UI/UX Design</li>
          </ul>
        </div>

        {/* === COLUNA 4 | CONTATO === */}
        <div className="footer-col">
          <h3>Contato</h3>
          <ul className="footer-contact">
            <li>
              <FaMapMarkerAlt />
              Av. Paulista, 1000 - Bela Vista<br />
              São Paulo - SP
            </li>
            <li>
              <FaEnvelope />
              contato@devforge.com
            </li>
            <li>
              <FaPhoneAlt />
              (11) 99999-9999
            </li>
          </ul>
        </div>

      </div>

      {/* === COPYRIGHT === */}
      <div className="footer-bottom">
        <p>© {anoAtual} DevForge. Todos os direitos reservados.</p>
        <div className="footer-links">
          <a href="#">Termos de Uso</a>
          <a href="#">Privacidade</a>
        </div>
      </div>
    </footer>
  );
}