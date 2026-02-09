import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import headerImg from "../assets/header-img.jpg"; 
import "./Home.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGlobe, faSitemap, faMobile, faCloudBolt, faArrowTrendUp, faCode,faX, 
  faDesktop, faShield, faHeadset, faSquareEnvelope, faArrowRight,faStar 
} from '@fortawesome/free-solid-svg-icons';
import { faConnectdevelop, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import mobileImg from './images/mobile.jpg';
import ecommerce from './images/ecommerce.jpg';
import dashboard from './images/dashboard.png';

import AOS from "aos";
import "aos/dist/aos.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Home() {
  const whatsappNumber = "5524992129512"; // Brasil + DDD + número
  const whatsappMessage = encodeURIComponent(
    "Olá! Gostaria de solicitar um orçamento para um site, sistema ou aplicativo."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

useEffect(() => {
    AOS.init({
      // Global settings:
      disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
      startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
      initClassName: 'aos-init', // class applied after initialization
      animatedClassName: 'aos-animate', // class applied on animation
      useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
      disableMutationObserver: false, // disables automatic mutations' detections (advanced)
      debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
      throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)
      

      // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
      offset: 160, // offset (in px) from the original trigger point
      delay: 0, // values from 0 to 3000, with step 50ms
      duration: 1200, // values from 0 to 3000, with step 50ms
      easing: 'ease', // default easing for AOS animations
      once: true, // whether animation should happen only once - while scrolling down
      mirror: false, // whether elements should animate out while scrolling past them
      anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

    });
}, []);

  const [modalOpen, setModalOpen] = useState(false);

  function abrirModal(e){
    e.preventDefault();
    setModalOpen(true);
  }

    function fecharModal() {
    setModalOpen(false);
  }

  return (
    <div>
      {modalOpen && (
   <div className="overlay">
       
      <div className="modal">
      <form>
        <div style={{float:"right"}} onClick={fecharModal} className="btn-fechar">
            <FontAwesomeIcon style={{color:"white"}} icon={faX} />
        </div>

          <h2>Entre em Contato</h2>
          <p>Preencha nosso formulário abaixo e nossa equipe entrará em contato!</p>

          <div className="space">
            <span>Nome Completo</span>
            <input type="text" placeholder="Seu Nome..."/>          
          </div>

           <div className="space">
            <span>E-mail</span>
            <input type="text" placeholder="seu@email.com"/>          
          </div>

           <div className="space">
            <span>Número / WhatsApp</span>
            <input type="text" placeholder="(00 00000-0000)"/>          
          </div>

          <input type="submit" name="acao" value="Enviar Mensagem"/>
          
      </form>
      </div>
   </div>
)}
      {/* Seção Home */}
      <section className="home" id="home">
        <div className="glow-effect glow-top-right"></div>
        <div className="glow-effect glow-bottom-right"></div>

        <div data-aos="fade-up" className="container-home">
          <div  className="text-home">  
            <div className="ino">
              <h2>Inovação Digital para o seu Negócio</h2>
            </div>
            <h1>
              Criamos Soluções digitais que{" "}
              <span className="highlight">impulsionam negócios</span>
            </h1>
            <p>
              Transformamos suas ideias em produtos digitais de alta performance. 
              Sites, aplicativos e sistemas web desenvolvidos com as tecnologias mais modernas do mercado.
            </p>
            <div className="btn">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faWhatsapp} /> Solicite um Orçamento
              </a>
            </div>
          </div>

          <div data-aos="fade-up" className="img-home">
            <img src={headerImg} alt="Header - Tecnologia e Inovação" />
          </div>
        </div>
      </section>

      {/* Seção Serviços */}
      <section className="servicos" id="servicos" style={{ minHeight: "100vh", padding: "100px 50px", color: "white" }}>
        <h1>Nossos Serviços</h1>
        <p>Oferecemos soluções completas em desenvolvimento de software, desde a concepção até o lançamento e manutenção.</p>
        <div data-aos="fade-up" className="container-servicos">
          <div className="servicos-box">
            <div className="icon-serv"><FontAwesomeIcon className="globe" icon={faGlobe} /></div>
            <h3>Desenvolvimento de Sites</h3>
            <span>Sites institucionais, landing pages e e-commerces modernos, rápidos e otimizados para SEO.</span>
          </div>

          <div className="servicos-box">
            <div className="icon-serv"><FontAwesomeIcon className="system" icon={faSitemap} /></div>
            <h3>Sistemas Web</h3>
            <span>Painéis administrativos, CRMs e plataformas SaaS personalizadas para a gestão do seu negócio.</span>
          </div>

          <div className="servicos-box">
            <div className="icon-serv"><FontAwesomeIcon className="mobile" icon={faMobile} /></div>
            <h3>Aplicativos Mobile</h3>
            <span>Apps nativos e híbridos para iOS e Android com a melhor experiência de usuário (UX/UI).</span>
          </div>

          <div className="servicos-box">
            <div className="icon-serv"><FontAwesomeIcon className="api" icon={faConnectdevelop} /></div>
            <h3>Integrações & APIs</h3>
            <span>Conectamos seus sistemas e automatizamos processos para aumentar a produtividade da sua equipe.</span>
          </div>
        </div>
      </section>

      {/* Seção Chamada */}
      <section className="chamada">
        <div data-aos="flip-up" className="container">
          <div className="box-chamada">
            <div className="icon-chamada"><FontAwesomeIcon className="icon-padrao" icon={faCloudBolt} /></div>
            <span>Alta Performance</span>
            <p>Aplicações otimizadas para carregar instantaneamente</p>

            <div className="icon-chamada"><FontAwesomeIcon className="icon-padrao" icon={faArrowTrendUp} /></div>
            <span>Escalabilidade</span>
            <p>Sistemas preparados para crescer junto com seu negócio.</p>
          </div>

          <div className="box-chamada">
            <div className="icon-chamada"><FontAwesomeIcon icon={faCode} className="icon-padrao" /></div>
            <span>Código Limpo</span>
            <p>Arquitetura moderna, legível e de fácil manutenção.</p>

            <div className="icon-chamada"><FontAwesomeIcon className="icon-padrao" icon={faDesktop} /></div>
            <span>Responsividade</span>
            <p>Experiência perfeita em desktop, tablet e mobile.</p>
          </div>

          <div className="box-chamada">
            <div className="icon-chamada"><FontAwesomeIcon className="icon-padrao" icon={faShield} /></div>
            <span>Segurança</span>
            <p>Proteção de dados e conformidade com as melhores práticas</p>

            <div className="icon-chamada"><FontAwesomeIcon className="icon-padrao" icon={faHeadset} /></div>
            <span>Suporte Técnico</span>
            <p>Equipe especializada pronta para ajudar quando precisar</p>
          </div>
        </div>
      </section>

      {/* Seção Portfólio */}
      <section id="portifolio" className="portifolio">
        <h2>Projetos Recentes</h2>
        <p>Conheça alguns dos nossos trabalhos de destaque e veja como ajudamos <span className="quebra">empresas a crescer.</span></p>
        <div className="container-portifolio">
          <div  style={{ backgroundImage: `url(${mobileImg})` }} className="cards-portifolio">
            <div className="margem">
            <p className="blue">Mobile Application</p>
            <h2 className="black">FinTech App</h2>
            <a className="blue">Ver detalhes</a>
          </div> 
        </div>

        <div style={{ backgroundImage: `url(${ecommerce})` }} className="cards-portifolio">
            <div className="margem">
            <p className="blue">Web Development</p>
            <h2 className="black">E-commerce Plataform</h2>
            <a className="blue">Ver detalhes</a>
          </div> 
        </div>

        <div style={{ backgroundImage: `url(${dashboard})` }} className="cards-portifolio">
            <div className="margem">
            <p className="blue">SaaS System</p>
            <h2 className="black">Analytics Dashboard</h2>
            <a className="blue">Ver detalhes</a>
          </div> 
        </div>
           
          
                   
        </div>
      </section>

  <section className="depoimentos">
  <h2>EMPRESAS QUE CONFIAM EM NOSSO TRABALHO</h2>

  <div className="container">
    <div className="content-depoimentos"><span>TechSolutions</span></div>
    <div className="content-depoimentos"><span>CreativeLabs</span></div>
    <div className="content-depoimentos"><span>InovaStart</span></div>
    <div className="content-depoimentos"><span>FutureCorp</span></div>
    <div className="content-depoimentos"><span>GlobalSystems</span></div>
    <div className="content-depoimentos"><span>DataFlow</span></div>
  </div>

  <h3>O que nossos clientes dizem</h3>

  <div className="container">
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000 }}
      spaceBetween={30}
      loop={true}
      breakpoints={{
        320: { slidesPerView: 1 },
        768: { slidesPerView: 1 },
        1024: { slidesPerView: 3 }
      }}
    >
      <SwiperSlide>
        <div className="box-depoimentos">
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <p>"A equipe da DevForge superou todas as nossas expectativas..."</p>
          <span>João Silva</span>
          <p>CEO, TechSolutions</p>
        </div>
      </SwiperSlide>

       <SwiperSlide>
        <div className="box-depoimentos">
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <p>"A equipe da DevForge superou todas as nossas expectativas..."</p>
          <span>João Silva</span>
          <p>CEO, TechSolutions</p>
        </div>
      </SwiperSlide>


 <SwiperSlide>
        <div className="box-depoimentos">
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <p>"A equipe da DevForge superou todas as nossas expectativas..."</p>
          <span>João Silva</span>
          <p>CEO, TechSolutions</p>
        </div>
      </SwiperSlide>




      <SwiperSlide>
        <div className="box-depoimentos">
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <p>"Profissionalismo e competência técnica ímpares..."</p>
          <span>Maria Oliveira</span>
          <p>Diretora de Marketing, CreativeLabs</p>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="box-depoimentos">
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <FontAwesomeIcon className="amare" icon={faStar} />
          <p>"Desde o primeiro contato até a entrega final..."</p>
          <span>Carlos Santos</span>
          <p>Founder, InovaStart</p>
        </div>
      </SwiperSlide>

    </Swiper>
  </div>
</section>


      {/* Seção Contato */}
      <section className="contato" id="contato">
        <h2>
          Pronto para levar seu negócio <br />
          para o <span>digital?</span>
        </h2>
        <p>
          Vamos conversar sobre o seu projeto. Nossa equipe está pronta
          para transformar suas ideias em realidade.
        </p>
        <div className="container">
          <div 
           data-aos="fade-right"
            className="btn center">
            <a data-aos="fade-right"
               onClick={abrirModal}
               style={{ fontSize: "25px" }}>
              <FontAwesomeIcon icon={faSquareEnvelope} /> Mande um E-mail
            </a>
          </div>

          <div 
            data-aos="fade-left"
            className="btn center">
            <a href="#portifolio" style={{ fontSize: "25px" }}>
              Ver Portifólio <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>

          
        </div>
      </section>

      {/* Botão WhatsApp Flutuante */}
      <a 
        href={whatsappLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <FontAwesomeIcon icon={faWhatsapp} size="2x" />
      </a>

     
      
    </div>
  );
}
