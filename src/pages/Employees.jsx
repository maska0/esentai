import React, { useState } from "react";
import "../assets/css/main.css";

// Импорт основных изображений
import emplesenImg from "../assets/imag/emplesen.svg";

// Импорт изображений сотрудников
import nastyaImg from "../assets/imag/empl/nastya.svg";
import ruslanImg from "../assets/imag/empl/ruslan.svg";
import kEkaterinaImg from "../assets/imag/empl/k.ekaterina.svg";
import nikitaImg from "../assets/imag/empl/nikita.svg";
import amirImg from "../assets/imag/empl/amir.svg";
import katyaImg from "../assets/imag/empl/katya.svg";
import sultanImg from "../assets/imag/empl/sultan.svg";
import zhasminImg from "../assets/imag/empl/zhasmin.svg";
import almasImg from "../assets/imag/empl/almas.svg";

// Импорт изображений курсов
import course1Img from "../assets/imag/course/course1.svg";
import course2Img from "../assets/imag/course/course2.svg";
import course3Img from "../assets/imag/course/course3.svg";
import course4Img from "../assets/imag/course/course4.svg";
import course5Img from "../assets/imag/course/course5.svg";
import course6Img from "../assets/imag/course/course6.svg";

function Employees() {
    // Состояние для поиска
    const [searchQuery, setSearchQuery] = useState("");
    
    // Данные всех сотрудников
    const allEmployees = [
        {
            id: 1,
            name: "А.Анастасия",
            position: "Ресепшен",
            birthDate: "09.09.01",
            phone: "8 777 888 9999",
            image: nastyaImg
        },
        {
            id: 2,
            name: "Р. Руслан",
            position: "Ген. Директор",
            birthDate: "01.01.95",
            phone: "8 777 888 9999",
            image: ruslanImg
        },
        {
            id: 3,
            name: "К. Екатерина",
            position: "менеджер",
            birthDate: "05.10.95",
            phone: "8 777 8888 9999",
            image: kEkaterinaImg
        },
        {
            id: 4,
            name: "Н. Никита",
            position: "Программист",
            birthDate: "01.01.95",
            phone: "8 777 888 9999",
            image: nikitaImg
        },
        {
            id: 5,
            name: "А. Амир",
            position: "менеджер",
            birthDate: "19.09.95",
            phone: "8 777 888 9999",
            image: amirImg
        },
        {
            id: 6,
            name: "К.Екатерина",
            position: "менеджер",
            birthDate: "18.11.98",
            phone: "8 777 888 9999",
            image: katyaImg
        },
        {
            id: 7,
            name: "С.Султан",
            position: "менеджер",
            birthDate: "25.11.92",
            phone: "8 777 888 9999",
            image: sultanImg
        },
        {
            id: 8,
            name: "Ж.Жасмин",
            position: "менеджер",
            birthDate: "19.12.98",
            phone: "8 777 888 9999",
            image: zhasminImg
        },
        {
            id: 9,
            name: "А.Алмас",
            position: "менеджер",
            birthDate: "25.11.93",
            phone: "8 777 888 9999",
            image: almasImg
        }
    ];
    
    // Фильтрация сотрудников по поисковому запросу
    const filteredEmployees = allEmployees.filter(employee =>
        employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.phone.includes(searchQuery)
    );
    
    // Основные сотрудники (первые 4 для верхней секции)
    const mainEmployees = allEmployees.slice(0, 4);
    
    // Сотрудники для "В этом месяце"
    const thisMonthEmployees = [
        allEmployees[0], // Анастасия
        allEmployees[4]  // Амир
    ];
    
    // Сотрудники для "Позже"
    const laterEmployees = allEmployees.slice(5, 9); // Екатерина, Султан, Жасмин, Алмас

    return (
        <div className="container">
            {/* Шапка с логотипом и кнопкой входа */}

            {/* Основной контент */}
            <main className="main-content">
                <div className="content-wrapper">
                    <div className="logo-img2">
                        <img src={emplesenImg} alt="esentaisquare offices" />
                    </div>
                    
                    {/* Левая колонка с контактами */}
                    <div className="left-column2">
                        <h2 className="empl-title">Наши сотрудники <br /></h2>
                        
                        {/* Основные карточки сотрудников */}
                        <div className="empl-card2">
                            {mainEmployees.map(employee => (
                                <div className="empl-card" key={employee.id}>
                                    <div className="empl-img">
                                        <img src={employee.image} alt={employee.name} />
                                    </div>
                                    <div className="empl-text">
                                        <p><span className="point"></span>{employee.name}</p>
                                        <p><span className="point"></span>{employee.position}</p>
                                        <p><span className="point"></span>{employee.birthDate}</p>
                                        <p><span className="point"></span>{employee.phone}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {/* Поиск сотрудников */}
                        <div className="poisk" onClick={() => document.getElementById("search-input")?.focus()}>
                            <div className="poisk-text">
                                <input
                                    id="search-input"
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Введите имя, должность или телефон..."
                                    style={{
                                        border: 'none',
                                        background: 'transparent',
                                        fontSize: '2vw',
                                        color: 'rgba(0, 0, 0, 0.7)',
                                        outline: 'none',
                                        width: '100%',
                                        textAlign: 'center',
                                        fontFamily: 'inherit'
                                    }}
                                />
                            </div>
                        </div>
                        
                        {/* Результаты поиска */}
                        {searchQuery && filteredEmployees.length > 0 && (
                            <div className="search-results">
                                <h3 style={{ 
                                    color: 'white', 
                                    marginBottom: '20px',
                                    fontSize: '1.8vw'
                                }}>
                                    Найдено сотрудников: {filteredEmployees.length}
                                </h3>
                                {filteredEmployees.map(employee => (
                                    <div className="poisk-empl" key={`search-${employee.id}`}>
                                        <div className="poisk-empl-img">
                                            <img src={employee.image} alt={employee.name} />
                                        </div>
                                        <p className="poisk-empl-text">
                                            {employee.name}({employee.birthDate}) - {employee.position}. <br />
                                            Тел: {employee.phone}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                        
                        {/* Если ничего не найдено */}
                        {searchQuery && filteredEmployees.length === 0 && (
                            <div className="poisk-empl" style={{ textAlign: 'center', padding: '30px' }}>
                                <p className="poisk-empl-text" style={{ color: 'white' }}>
                                    Сотрудники не найдены. Попробуйте другой запрос.
                                </p>
                            </div>
                        )}
                        

                        
                        {/* Дни рождения */}
                        <div className="dr">
                            <h2 className="dr1-title">Дни рождения <br /></h2>
                            
                            <div className="dr-card2">
                                {/* Карточка "Сегодня" */}
                                <div className="dr-card">
                                    <h2 className="dr-title">Сегодня</h2>
                                    <div className="dr-img">
                                        <img src={nikitaImg} alt="Никита" />
                                    </div>
                                    <div className="dr1-text">
                                        <p>Н. Никита</p>
                                        <p>8 777 888 9999</p>
                                    </div>
                                </div>
                                
                                {/* Карточка "В этом месяце" */}
                                <div className="dr3-card">
                                    <h2 className="dr-title">В этом месяце<br /></h2>
                                    
                                    {thisMonthEmployees.map(employee => (
                                        <div className="dr2-card" key={`month-${employee.id}`}>
                                            <div className="empl1-img">
                                                <img src={employee.image} alt={employee.name} />
                                            </div>
                                            <div className="dr-text">
                                                <p>{employee.name}</p>
                                                <p>{employee.birthDate}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <h2 className="dr1-title">Позже <br /></h2>
                            
                            <div className="dr4-card">
                                {laterEmployees.map(employee => (
                                    <div className="dr5-card" key={`later-${employee.id}`}>
                                        <div className="empl2-img">
                                            <img src={employee.image} alt={employee.name} />
                                        </div>
                                        <div className="dr2-text">
                                            <p>{employee.name}</p>
                                            <p>{employee.birthDate}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        {/* Курсы */}
                        <h2 className="dr1-title">Курсы <br /></h2>

                        <div className="course-card">
                            <div className="course2-card">
                                {/* КУРС 1 */}
                                <a href="https://geekbot.com/blog/free-survey-tools/" target="_blank" rel="noopener noreferrer" className="course-link">
                                    <div className="course-card2">
                                        <div className="empl1-img">
                                            <img src={course1Img} alt="11 бесплатных инструментов для опросов" />
                                        </div>
                                        <div className="course-text">
                                            <p>11 бесплатных инструментов для опросов и сбора данных в 2025 году...</p>
                                        </div>
                                    </div>
                                </a>
                                
                                {/* КУРС 2 */}
                                <a href="https://skills.enbek.kz/ru/course-catalog/course/884" target="_blank" rel="noopener noreferrer" className="course-link">
                                    <div className="course-card2">
                                        <div className="empl1-img">
                                            <img src={course2Img} alt="Менеджмент организации" />
                                        </div>
                                        <div className="course-text">
                                            <p>Менеджмент организации...</p>
                                        </div>
                                    </div>
                                </a>
                            </div>
                            
                            {/* КУРС 3 */}
                            <a href="https://skills.enbek.kz/ru/course-catalog/course/1231" target="_blank" rel="noopener noreferrer" className="course-link">
                                <div className="course1-card">
                                    <div className="course-text">
                                        <p>Цифровой банк навыков: от навыка к профессии — практическое руководство...</p>
                                    </div>
                                    <div className="empl-img">
                                        <img src={course3Img} alt="Цифровой банк навыков" />
                                    </div>
                                </div>
                            </a>
                        </div>

                        <div className="course-card">
                            {/* КУРС 4 */}
                            <a href="https://skills.enbek.kz/ru/course-catalog/course/465" target="_blank" rel="noopener noreferrer" className="course-link">
                                <div className="course1-card">
                                    <div className="empl-img">
                                        <img src={course4Img} alt="Организация деятельности офиса" />
                                    </div>
                                    <div className="course-text">
                                        <p>Организация деятельности офиса...</p>
                                    </div>
                                </div>
                            </a>
                            
                            <div className="course2-card">
                                {/* КУРС 5 */}
                                <a href="https://skills.enbek.kz/ru/course-catalog/course/465" target="_blank" rel="noopener noreferrer" className="course-link">
                                    <div className="course-card2">
                                        <div className="course-text">
                                            <p>Кадровая служба современной организации...</p>
                                        </div>
                                        <div className="empl1-img">
                                            <img src={course5Img} alt="Кадровая служба" />
                                        </div>
                                    </div>
                                </a>
                                
                                {/* КУРС 6 */}
                                <a href="https://skills.enbek.kz/ru/course-catalog/course/455" target="_blank" rel="noopener noreferrer" className="course-link">
                                    <div className="course-card2">
                                        <div className="course-text">
                                            <p>Техника эффективных продаж...</p>
                                        </div>
                                        <div className="empl1-img">
                                            <img src={course6Img} alt="Техника эффективных продаж" />
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Футер */}
            <footer className="footer">
                <p>© 2025 Esentai Square Offices. Все права защищены.</p>
            </footer>
        </div>
    );
}

export default Employees;