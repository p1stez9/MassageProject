import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AuthStyles.css';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        fullName: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:3001/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                alert('สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ');
                navigate('/login');
            } else {
                setError(data.message || 'เกิดข้อผิดพลาดในการสมัครสมาชิก');
            }
        } catch (err) {
            console.error(err);
            setError('ไม่สามารถติดต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <nav className="lr-nav nav-scrolled">
                <div className="nav-wrapper">
                    <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <span className="logo-brand">หมอลักษณ์</span>
                        <span className="logo-sub">นวดแผนไทย</span>
                    </div>
                </div>
            </nav>

            <div className="auth-container fade-in visible">
                <h1 className="auth-title">สมัครสมาชิก</h1>
                
                {error && <div className="error-message">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-group">
                        <label htmlFor="fullName">ชื่อ-นามสกุล</label>
                        <input 
                            type="text" 
                            id="fullName" 
                            name="fullName"
                            className="auth-input" 
                            placeholder="ตัวอย่าง: สมหมาย ใจดี"
                            value={formData.fullName}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="auth-group">
                        <label htmlFor="username">อีเมล (Username)</label>
                        <input 
                            type="email" 
                            id="username" 
                            name="username"
                            className="auth-input" 
                            placeholder="example@email.com"
                            value={formData.username}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="auth-group">
                        <label htmlFor="password">รหัสผ่าน</label>
                        <input 
                            type="password" 
                            id="password" 
                            name="password"
                            className="auth-input" 
                            placeholder="อย่างน้อย 6 ตัวอักษร"
                            value={formData.password}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    
                    <button type="submit" className="lr-btn auth-btn" disabled={isLoading}>
                        {isLoading ? 'กำลังประมวลผล...' : 'ลงทะเบียน'}
                    </button>
                </form>

                <div className="auth-links">
                    มีบัญชีอยู่แล้ว? 
                    <Link to="/login">เข้าสู่ระบบที่นี่</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
