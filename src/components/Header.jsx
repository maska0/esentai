import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

function Header({ user, isAdmin }) {
    const location = useLocation();
    const navigate = useNavigate();
    const currentPath = location.pathname;

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate("/");
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    return (
        <header className="header">
            {/* Главная */}
            <Link to="/">
                <button className={currentPath === "/" ? "login-per" : "login-btn"}>
                    главная
                </button>
            </Link>

            {/* Сотрудникам - только для авторизованных */}
            {user ? (
                <Link to="/employees">
                    <button className={currentPath === "/employees" ? "login-per" : "login-btn"}>
                        сотрудникам
                    </button>
                </Link>
            ) : (
                <button 
                    className="login-btn" 
                    style={{ opacity: 0.6, cursor: "not-allowed" }}
                    disabled
                >
                    сотрудникам
                </button>
            )}

            {/* Админка - только для админов */}
            {isAdmin && (
                <Link to="/admin">
                    <button className={currentPath.startsWith("/admin") ? "login-per" : "login-btn"}>
                        админка
                    </button>
                </Link>
            )}

            {/* Вход/Выход */}
            {user ? (
                <button 
                    className="login-btn" 
                    onClick={handleLogout}
                >
                    выход
                </button>
            ) : (
                <Link to="/login">
                    <button className={currentPath === "/login" ? "login-per" : "login-btn"}>
                        вход
                    </button>
                </Link>
            )}
        </header>
    );
}

export default Header;