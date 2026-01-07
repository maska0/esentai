import React from "react";
import { Link } from "react-router-dom";
import "../assets/css/main.css";

// Импорт изображений
import registImg from "../assets/imag/regist.svg";

function Confirmation() {
    return (
        <div className="login-container">
            <div className="login-bg">
                <img src={registImg} alt="Esentai Square Offices" />
            </div>
            
            {/* Карточка подтверждения */}
            <div className="login-overlay">
                <div className="zaivka-card">
                    <p className="zaivka-title">Заявка отправлена администрации</p>
                    <p className="register-text">
                        Ответ придет на ваш email
                    </p>
                    
                    <div style={{ marginTop: "30px", textAlign: "center" }}>
                        <Link to="/">
                            <button className="login-submit-btn" style={{ width: "200px" }}>
                                На главную
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Confirmation;