// src/pages/AdminPanel.jsx
import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot,
  query,
  orderBy 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import '../assets/css/main.css';

function AdminPanel() {
    const [employees, setEmployees] = useState([]);
    const [courses, setCourses] = useState([]);
    const [activeTab, setActiveTab] = useState('employees');
    
    // Состояние для нового сотрудника
    const [newEmployee, setNewEmployee] = useState({
        full_name: '',
        position: '',
        birth_date: '',
        phone: '',
        email: '',
        photo_url: '',
        category: 'general',
        department: '',
        created_at: new Date()
    });
    
    // Состояние для нового курса
    const [newCourse, setNewCourse] = useState({
        title: '',
        description: '',
        link_url: '',
        image_url: '',
        created_at: new Date()
    });
    
    const [uploadingImage, setUploadingImage] = useState(false);

    // REAL-TIME подписка на сотрудников
    useEffect(() => {
        const q = query(collection(db, 'employees'), orderBy('created_at', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const employeesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setEmployees(employeesData);
        });
        
        return () => unsubscribe();
    }, []);

    // REAL-TIME подписка на курсы
    useEffect(() => {
        const q = query(collection(db, 'courses'), orderBy('created_at', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const coursesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setCourses(coursesData);
        });
        
        return () => unsubscribe();
    }, []);

    // Загрузка изображения в Firebase Storage
    const uploadImage = async (file) => {
        if (!file) return null;
        
        setUploadingImage(true);
        try {
            const storageRef = ref(storage, `employees/${Date.now()}_${file.name}`);
            await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(storageRef);
            return downloadURL;
        } catch (error) {
            console.error('Error uploading image:', error);
            return null;
        } finally {
            setUploadingImage(false);
        }
    };

    // Добавление сотрудника
    const handleAddEmployee = async (e) => {
        e.preventDefault();
        
        try {
            const employeeToAdd = {
                ...newEmployee,
                created_at: new Date()
            };
            
            await addDoc(collection(db, 'employees'), employeeToAdd);
            
            // Очистка формы
            setNewEmployee({
                full_name: '',
                position: '',
                birth_date: '',
                phone: '',
                email: '',
                photo_url: '',
                category: 'general',
                department: '',
                created_at: new Date()
            });
            
            alert('Сотрудник успешно добавлен!');
        } catch (error) {
            console.error('Error adding employee:', error);
            alert('Ошибка при добавлении сотрудника');
        }
    };

    // Добавление курса
    const handleAddCourse = async (e) => {
        e.preventDefault();
        
        try {
            const courseToAdd = {
                ...newCourse,
                created_at: new Date()
            };
            
            await addDoc(collection(db, 'courses'), courseToAdd);
            
            // Очистка формы
            setNewCourse({
                title: '',
                description: '',
                link_url: '',
                image_url: '',
                created_at: new Date()
            });
            
            alert('Курс успешно добавлен!');
        } catch (error) {
            console.error('Error adding course:', error);
            alert('Ошибка при добавлении курса');
        }
    };

    // Удаление сотрудника
    const handleDeleteEmployee = async (id) => {
        if (window.confirm('Удалить сотрудника?')) {
            try {
                await deleteDoc(doc(db, 'employees', id));
            } catch (error) {
                console.error('Error deleting employee:', error);
            }
        }
    };

    // Удаление курса
    const handleDeleteCourse = async (id) => {
        if (window.confirm('Удалить курс?')) {
            try {
                await deleteDoc(doc(db, 'courses', id));
            } catch (error) {
                console.error('Error deleting course:', error);
            }
        }
    };

    return (
        <main className="main-content">
            <div className="content-wrapper">
                <h1 className="empl-title">Админ-панель Esentai Square</h1>
                
                {/* Табы */}
                <div className="admin-tabs">
                    <button 
                        className={`admin-tab ${activeTab === 'employees' ? 'active' : ''}`}
                        onClick={() => setActiveTab('employees')}
                    >
                        Сотрудники ({employees.length})
                    </button>
                    <button 
                        className={`admin-tab ${activeTab === 'courses' ? 'active' : ''}`}
                        onClick={() => setActiveTab('courses')}
                    >
                        Курсы ({courses.length})
                    </button>
                </div>
                
                {/* Форма добавления сотрудника */}
                {activeTab === 'employees' && (
                    <div className="admin-section">
                        <h2>Добавить нового сотрудника</h2>
                        <form onSubmit={handleAddEmployee} className="admin-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>ФИО *</label>
                                    <input
                                        type="text"
                                        value={newEmployee.full_name}
                                        onChange={(e) => setNewEmployee({...newEmployee, full_name: e.target.value})}
                                        required
                                        placeholder="А.Анастасия"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Должность *</label>
                                    <input
                                        type="text"
                                        value={newEmployee.position}
                                        onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
                                        required
                                        placeholder="Ресепшен"
                                    />
                                </div>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Дата рождения</label>
                                    <input
                                        type="text"
                                        value={newEmployee.birth_date}
                                        onChange={(e) => setNewEmployee({...newEmployee, birth_date: e.target.value})}
                                        placeholder="09.09.01"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Телефон</label>
                                    <input
                                        type="text"
                                        value={newEmployee.phone}
                                        onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
                                        placeholder="8 777 888 9999"
                                    />
                                </div>
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Категория</label>
                                    <select
                                        value={newEmployee.category}
                                        onChange={(e) => setNewEmployee({...newEmployee, category: e.target.value})}
                                    >
                                        <option value="general">Основные сотрудники</option>
                                        <option value="birthday_today">День рождения сегодня</option>
                                        <option value="birthday_month">День рождения в этом месяце</option>
                                        <option value="birthday_later">День рождения позже</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>URL фотографии</label>
                                    <input
                                        type="text"
                                        value={newEmployee.photo_url}
                                        onChange={(e) => setNewEmployee({...newEmployee, photo_url: e.target.value})}
                                        placeholder="nastya.svg"
                                    />
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label>Загрузить фото</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={async (e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const imageUrl = await uploadImage(file);
                                            if (imageUrl) {
                                                setNewEmployee({...newEmployee, photo_url: imageUrl});
                                            }
                                        }
                                    }}
                                    disabled={uploadingImage}
                                />
                                {uploadingImage && <p>Загрузка изображения...</p>}
                            </div>
                            
                            <button 
                                type="submit" 
                                className="login-submit-btn"
                                disabled={uploadingImage}
                            >
                                {uploadingImage ? 'Загрузка...' : 'Добавить сотрудника'}
                            </button>
                        </form>
                        
                        {/* Список сотрудников */}
                        <div className="admin-list">
                            <h3>Все сотрудники</h3>
                            <div className="items-grid">
                                {employees.map(emp => (
                                    <div key={emp.id} className="admin-item-card">
                                        <div className="item-header">
                                            <strong>{emp.full_name}</strong>
                                            <button 
                                                onClick={() => handleDeleteEmployee(emp.id)}
                                                className="delete-btn"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                        <div className="item-details">
                                            <span>{emp.position}</span>
                                            {emp.category && (
                                                <span className="item-category">{emp.category}</span>
                                            )}
                                        </div>
                                        {emp.birth_date && (
                                            <div className="item-date">Дата рождения: {emp.birth_date}</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Форма добавления курса */}
                {activeTab === 'courses' && (
                    <div className="admin-section">
                        <h2>Добавить новый курс</h2>
                        <form onSubmit={handleAddCourse} className="admin-form">
                            <div className="form-group">
                                <label>Название курса *</label>
                                <input
                                    type="text"
                                    value={newCourse.title}
                                    onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                                    required
                                    placeholder="Менеджмент организации..."
                                />
                            </div>
                            
                            <div className="form-group">
                                <label>Описание</label>
                                <textarea
                                    value={newCourse.description}
                                    onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                                    rows="3"
                                    placeholder="Описание курса..."
                                />
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Ссылка на курс *</label>
                                    <input
                                        type="url"
                                        value={newCourse.link_url}
                                        onChange={(e) => setNewCourse({...newCourse, link_url: e.target.value})}
                                        required
                                        placeholder="https://example.com/course"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>URL изображения</label>
                                    <input
                                        type="text"
                                        value={newCourse.image_url}
                                        onChange={(e) => setNewCourse({...newCourse, image_url: e.target.value})}
                                        placeholder="course1.svg"
                                    />
                                </div>
                            </div>
                            
                            <button type="submit" className="login-submit-btn">
                                Добавить курс
                            </button>
                        </form>
                        
                        {/* Список курсов */}
                        <div className="admin-list">
                            <h3>Все курсы</h3>
                            <div className="items-grid">
                                {courses.map(course => (
                                    <div key={course.id} className="admin-item-card">
                                        <div className="item-header">
                                            <strong>{course.title}</strong>
                                            <button 
                                                onClick={() => handleDeleteCourse(course.id)}
                                                className="delete-btn"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                        <div className="item-details">
                                            <a href={course.link_url} target="_blank" rel="noopener noreferrer">
                                                Перейти к курсу →
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default AdminPanel;