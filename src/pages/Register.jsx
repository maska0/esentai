import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/main.css";

// Импорт изображений
import registImg from "../assets/imag/regist.svg";

function Register() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        // Простая валидация
        if (!email || !name) {
            setError("Заполните все поля");
            return;
        }

        // Проверка email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Введите корректный email");
            return;
        }

        // В реальном приложении здесь был бы запрос к API
        console.log("Регистрация:", { email, name });
        
        // Перенаправляем на страницу подтверждения
        navigate("/confirmation");
    };

    return (
        <div className="login-container">
            <div className="login-bg">
                <img src={registImg} alt="Esentai Square Offices" />
            </div>
            
            {/* Карточка регистрации */}
            <div className="login-overlay">
                <div className="login-card">
                    <div className="login-card-header">
                        <h1 className="login-title">Регистрация</h1>
                    </div>
                    
                    {error && (
                        <div className="error-message" style={{ 
                            color: "#ff4444", 
                            marginBottom: "15px",
                            textAlign: "center"
                        }}>
                            {error}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label htmlFor="email" className="form-label">Email</label>
                            <div className="input-wrapper">
                                <i className="fas fa-envelope"></i>
                                <input 
                                    type="email" 
                                    id="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="form-input" 
                                    placeholder="Введите ваш email" 
                                    required
                                />
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="name" className="form-label">Имя</label>
                            <div className="input-wrapper">
                                <i className="fas fa-user"></i>
                                <input 
                                    type="text" 
                                    id="name" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="form-input" 
                                    placeholder="Введите ваше имя" 
                                    required
                                />
                            </div>
                        </div>
                        
                        <button type="submit" className="login-submit-btn">
                            Отправить
                        </button>
                    </form>
                    
                    <div className="login-card-footer">
                        <p className="register-text">
                            Заявка на регистрацию
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;