import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRocket, faEarthAmericas,faCheck,faLightbulb,faShieldHalved,faHandshake, faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import "./Home.css";
import escritorio from './images/escritorio.jpg';
export default function Sobre() {
  return (
    <div
      className="fundo"
      style={{
        padding: "50px",
        background:
          "linear-gradient(135deg, #050816 0%, #0B1026 40%, #111827 70%, #1E1B4B 100%)"
      }}
    >
      {/* GLOWS */}
      <div className="glow-effect glow-top-right"></div>
      <div className="glow-effect glow-bottom-right"></div>

      {/* CONTEÚDO */}
      <section className="sobre">
       <div  data-aos="fade-up-right" className="content-img">
        <h2>Impulsionando Negócios com <span>Inovação Digital</span></h2>
         <p>A DevForge é uma agência especializada em desenvolvimento de soluções digitais que ajudam negócios a prosperarem. 
          Nossa missão é transformar suas ideias em realidade, criando produtos digitais de alta performance que elevam sua empresa
          ao próximo nível. Combinamos criatividade, tecnologia e compromisso para entregar sites, sitemas, aplicativos e sistemas quem alavancam resultados 
          e impulsionam o crescimento de nossos cliente.</p>

            <div  data-aos="zoom-in-down" className="cards">
              <p>+5</p>
              <span>Anos</span>
              <p>de experiência</p>
            </div>

            <div  data-aos="zoom-in-down" className="cards">
              <p>+200</p>
              <span>Projetos</span>
              <p>desenvolvidos</p>
            </div>

            <div  data-aos="zoom-in-down" className="cards">
              <p>+150</p>
              <span>clientes</span>
              <p>satisfeitos</p>
            </div>

       </div>

      <div data-aos="fade-up-left" className="sobre-img">
        <img src={escritorio}/>
      </div>

      </section>
      <div className="clear"></div>

      <section>
        <div className="banner-sobre">
          
          <div data-aos="zoom-out-down" className="banner-box1">
            <h2><FontAwesomeIcon className='colorido' icon={faRocket} /> Nossa Missão</h2>
            <p>Transformar idias em <span>soluções digitais inovadoras</span> que tragam sucesso e crescimento sustentável para nossos clientes</p>
          </div>

          <div data-aos="zoom-out-down" className="banner-box1">
            <h2><FontAwesomeIcon className='colorido' icon={faShieldHalved} /> Nossa Abordagem</h2>
            <p>Utilizamos metodologias <span>ágeis e tecnológias modernas</span> para garantir projetos eficientes e sob medida.</p>
          </div>

          <div data-aos="zoom-out-down" className="banner-box1">
            <h2><FontAwesomeIcon className='colorido' icon={faCheck} /> Por Que Escolher a DevForge?</h2>
            <p>Experiência comprovada, equipe <span>especializada e compromisso</span> com a entrega de resultados excepcionais</p>
          </div>
          
        </div>
        <div className="clear"></div>
      </section>

      <section className='final'>
        <h2>Nossa <span>Cultura</span></h2>

        <div className='banner-final'>

          <div data-aos="fade-down-right" className='cards'>
            <div className='border'><FontAwesomeIcon style={{ color: "white",fontSize:"45px",paddingBottom:"20px",position:"relative",top:"15px" }} icon={faLightbulb} /></div>
            <h3>Inovação Constante</h3>
            <p>Buscamos evolução contínua em cada projeto, explorando novas tecnologias, tendências de mercado e soluções criativas para entregar produtos modernos, eficientes e preparados para o futuro digital.</p>
          </div>

           <div data-aos="fade-down-right" className='cards'>
            <div className='border'><FontAwesomeIcon style={{ color: "white",fontSize:"45px",paddingBottom:"20px",position:"relative",top:"15px" }} icon={faShieldHalved} /></div>
            <h3>Compromisso com Qualidade</h3>
            <p>Trabalhamos com responsabilidade e atenção aos detalhes em todas as etapas do desenvolvimento, garantindo soluções robustas, seguras e alinhadas aos mais altos padrões de qualidade.</p>
          </div>

           <div data-aos="fade-down-right" className='cards'>
            <div className='border'><FontAwesomeIcon style={{ color: "white",fontSize:"45px",paddingBottom:"20px",position:"relative",top:"15px" }} icon={faHandshake} /></div>
            <h3>Parceria com Clientes</h3>
            <p>Valorizamos relações transparentes e colaborativas, entendendo as necessidades de cada cliente para construir soluções personalizadas e resultados que realmente fazem a diferença no negócio.</p>
          </div>

           <div data-aos="fade-down-right" className='cards'>
            <div className='border'><FontAwesomeIcon style={{ color: "white",fontSize:"45px",paddingBottom:"20px",position:"relative",top:"15px" }} icon={faCircleCheck} /></div>
            <h3>Foco em Resultados</h3>
            <p>Nosso objetivo vai além do código: entregamos soluções estratégicas que impulsionam crescimento, melhoram processos e geram impacto real e mensurável para nossos clientes.</p>
          </div>

        </div>
      </section>
      
    </div>
  );
}