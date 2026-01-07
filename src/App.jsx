import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase/config";
import Header from "./components/Header";
import Home from "./pages/Home";
import Employees from "./pages/Employees";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Confirmation from "./pages/Confirmation";
import AdminPanel from "./pages/AdminPanel";
import "./assets/css/main.css";

function App() {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    // Следим за состоянием авторизации
// В App.jsx временно упростите проверку админа
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            
            if (currentUser) {
                // Временное решение: если email admin@esentai.com - считаем админом
                setIsAdmin(currentUser.email === "admin@esentai.com");
                
                // Или попробуйте получить из Firestore
                try {
                    const adminDoc = await getDoc(doc(db, "admins", currentUser.uid));
                    if (adminDoc.exists()) {
                        setIsAdmin(adminDoc.data().isAdmin === true);
                    } else {
                        // Если документ не найден, проверяем по email
                        setIsAdmin(currentUser.email === "admin@esentai.com");
                    }
                } catch (error) {
                    console.error("Error checking admin status:", error);
                    setIsAdmin(currentUser.email === "admin@esentai.com");
                }
            } else {
                setIsAdmin(false);
            }
            
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const ProtectedRoute = ({ children }) => {
        if (!user) {
            return <Navigate to="/login" />;
        }
        return children;
    };

    const AdminRoute = ({ children }) => {
        if (!user) {
            return <Navigate to="/login" />;
        }
        if (!isAdmin) {
            return <Navigate to="/" />;
        }
        return children;
    };

    if (loading) {
        return (
            <div className="container">
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                    color: "white"
                }}>
                    Загрузка...
                </div>
            </div>
        );
    }

    return (
        <BrowserRouter>
            <div className="container">
                <Header user={user} isAdmin={isAdmin} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/confirmation" element={<Confirmation />} />
                    
                    <Route 
                        path="/employees" 
                        element={
                            <ProtectedRoute>
                                <Employees />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/admin" 
                        element={
                            <AdminRoute>
                                <AdminPanel />
                            </AdminRoute>
                        } 
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;