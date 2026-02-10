
import { findIconDefinition } from '@fortawesome/fontawesome-svg-core';
import React from "react";
import "./Home.css";
import ia from './images/ia.png';
import blockchain from './images/blockchain.jpg'
import ciberseguranca from './images/ciberseguranca.jpg'

export default function Noticias() {

function cancelarEnvio(e) {
  e.preventDefault();
  console.log("Formulário interceptado com sucesso 🚀");
}
  return (
    <div style={{padding: "50px 0",background: "linear-gradient(180deg, #01061f, #0d0d1a)"}}> 
        <section className='blog'>
              <div className='container-blog'>
              <div data-aos="fade-down" className='line'></div>
              <span data-aos="fade-down">PORTAL DE NOTÍCIAS</span>
              <h2 data-aos="fade-down">Tech Insights & <span className='inova'>Inovação</span></h2>

              <div data-aos="fade-down" className='conteudo-blog'>
                <div  style={{ backgroundImage: `url(${ia})` }} className='news-blog'>
                    <span className='title'>Inteligência Artificial</span>
                    <h2>O Futuro da Inteligência Artificial Generativa nos Negócios</h2>
                    <p>Como empresas estão utilizando LLMs para automatizar processos, criar conteúdo personalizado e revolucionar o atendimento ao cliente em 2026.</p>
                    <span className='down-blog'>Pedro Henrique</span>
                    <span className='down-blog'>06, Fev, 2026</span>
                    <span className='down-blog'>8 min de leitura</span>
                </div>

                <div data-aos="fade-down" className='news-blog2'>
                  <div style={{ backgroundImage: `url(${ciberseguranca})` }}  className='blog-img'>

                  </div>
                    <span>Segurança</span>
                    <h2>Cibersegurança: Novas Ameaças em Ambientes Cloud</h2>
                    <p>Estratégias essenciais para proteger dados sensíveis em arquiteturas de nuvem híbrida.</p>

                </div>



                <div data-aos="fade-down" className='news-blog2'>
                  <div style={{ backgroundImage: `url(${blockchain})` }}  className='blog-img'>

                  </div>
                    <span>Blockchain</span>
                    <h2>Web 3.0 e o Impacto do Blockchain nas Finanças</h2>
                    <p>Descentralização financeira (DeFi) e como contratos inteligentes estão mudando o mercado.</p>

                </div>
              </div>
              


              <div  data-aos="fade-left" className='sidebar'>
                  <div className='updates'>
                    <h2>Em Alta</h2>

                    <div className='updates-content'>
                      <span className='number-content'>01 </span>
                      <span>React 19 Updates</span>
                      <p>2hrs atrás</p>
                    </div>

                    <div className='updates-content'>
                      <span className='number-content'>02 </span>
                      <span>React 19 Updates</span>
                      <p>2hrs atrás</p>
                    </div>

                    <div className='updates-content'>
                      <span className='number-content'>03 </span>
                      <span>React 19 Updates</span>
                      <p>2hrs atrás</p>
                    </div>

                    <div className='updates-content'>
                      <span className='number-content'>04 </span>
                      <span>React 19 Updates</span>
                      <p>2hrs atrás</p>
                    </div>

                    <div className='updates-content'>
                     <span className='number-content'>05 </span>
                      <span>React 19 Updates</span>
                      <p>2hrs atrás</p>
                    </div>
                  </div>

                  
                    <div className='categorias'>
                      <h2>Categorias</h2>
                      <div className='box-categorias'>
                        <span>Development</span>
                        <span className='right'>12</span>
                      </div>

                       <div className='box-categorias'>
                        <span>Dsign UI/UX</span>
                        <span className='right'>8</span>
                      </div>


                      <div className='box-categorias'>
                        <span>Mobile</span>
                        <span className='right'>5</span>
                      </div>

                      <div className='box-categorias'>
                        <span>Backend</span>
                        <span className='right'>9</span>
                      </div>

                      <div className='box-categorias'>
                        <span>Career</span>
                        <span className='right'>4</span>
                      </div>
                    </div>

                    <div className='categorias-form'>
                      <form onSubmit={cancelarEnvio}>
                        <h2>DevForge News</h2>
                        <p>Receba as últimas novidades tech diretamente na sua caixa de entrada.</p>
                        <input type="email" placeholder="Seu melhor e-mail" />
                        <button type="submit">Inscrever-se</button>
                      </form>
                    </div>
              </div>
            </div>
            <div className='clear'></div>
        </section>
    </div>
  );
}