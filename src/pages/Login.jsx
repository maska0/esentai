import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import "../assets/css/main.css";

// Импорт изображений
import registImg from "../assets/imag/regist.svg";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // Пробуем войти
            await signInWithEmailAndPassword(auth, email, password);
            
            // После успешного входа редирект
            navigate("/employees");
            
        } catch (error) {
            console.error("Login error:", error);
            
            switch (error.code) {
                case "auth/user-not-found":
                case "auth/wrong-password":
                    setError("Неверный email или пароль");
                    break;
                case "auth/too-many-requests":
                    setError("Слишком много попыток. Попробуйте позже");
                    break;
                default:
                    setError("Ошибка при входе. Попробуйте снова");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDemoLogin = () => {
        setEmail("admin@esentai.com");
        setPassword("admin123");
    };

    return (
        <div className="login-container">
            <div className="login-bg">
                <img src={registImg} alt="Esentai Square Offices" />
            </div>
            
            <div className="login-overlay">
                <div className="login-card">
                    <div className="login-card-header">
                        <h1 className="login-title">Вход в систему</h1>
                    </div>
                    
                    {error && (
                        <div className="error-message">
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
                                    placeholder="admin@esentai.com" 
                                    required
                                />
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="password" className="form-label">Пароль</label>
                            <div className="input-wrapper">
                                <i className="fas fa-lock"></i>
                                <input 
                                    type="password" 
                                    id="password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="form-input" 
                                    placeholder="Пароль" 
                                    required
                                />
                            </div>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="login-submit-btn"
                            disabled={loading}
                        >
                            {loading ? "Вход..." : "Войти"}
                        </button>
                        
                    </form>
                    
                </div>
            </div>
        </div>
    );
}

export default Login;