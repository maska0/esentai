import React from 'react';
import "../assets/css/main.css"; // Конкретный файл // Или ваш основной CSS файл
import businesImg from "../assets/imag/busines_center.svg";
import resepsh from "../assets/imag/resepsh.svg";
import resepshglav from "../assets/imag/resepshglav.svg";
import group from "../assets/imag/Group1.svg";
// import from "../assets/imag/";
// import from "../assets/imag/";
// import from "../assets/imag/";
// import from "../assets/imag/";



function Home() {
    return (
        <>
            <main className="main-content">
                <div className="content-wrapper">
                    <div className="logo-img">
                        <img src={group} alt="esentaisquare offices" />
                    </div>
                    
                    {/* Левая колонка с контактами */}
                    <div className="left-column">
                        <div className="contact-card">
                            <div className="contact-info">
                                <div className="logo-img">
                                    <img src={businesImg} alt="Фото бизнес-центра Esentai Square" />
                                </div>
                            </div>
                            
                            <div className="contact-info">
                                <div className="info-item">
                                    <div className="info-text">
                                        <h2 className="contact-title">
                                            Бизнес-центр: <br />
                                            <span style={{ color: '#EB641F' }}>esentai</span>square offices
                                        </h2>
                                        <br /><br />
                                        <p>Бостандыкский р-н, проспект Аль-Фараби 77/8</p>
                                        <p className="info-sub">2-3 этаж</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="contact2-info">
                                <div className="info-item">
                                    <div className="info-text">
                                        <p><strong>Пн — Пт:</strong> 08:00–18:00</p>
                                        <p><strong>Перерыв:</strong> 13:00–14:00</p>
                                        <p><strong>Сб — Вс:</strong> Выходной</p>
                                        <br /><br />
                                        <p><strong>Контакты:</strong> +7-771-746-00-00</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="contact-info">
                                <div className="logo-img">
                                    <img src={resepsh} alt="esentaisquare offices" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Правая колонка с описанием */}
                    <div className="right-column">
                        <div className="about-section">
                            <h2 className="about-title">О нас:</h2>
                            <div className="about-content">
                                <p>Офисы в ESENTAI SQUARE OFFICES доступны для аренды. Бизнес-центр находится в удобной локации — легко добраться в любую часть города. Район хорошо развит: есть вся необходимая деловая и торговая инфраструктура для комфорта сотрудников.</p>
                                
                                <div className="logo-img">
                                    <img src={resepshglav} alt="esentaisquare offices" />
                                </div>
                                
                                <p>Офисы соответствуют классу B+ и оснащены современными инженерными системами. Можно арендовать помещения с отделкой или без. В здании — качественный ремонт в общих зонах, круглосуточная охрана и выгодное окружение резидентов.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="footer">
                <p>© 2025 Esentai Square Offices. Все права защищены.</p>
            </footer>
        </>
    );
}

export default Home;