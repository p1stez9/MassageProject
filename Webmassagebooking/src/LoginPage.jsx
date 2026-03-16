import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import './AuthStyles.css';

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Get the return url from location state, or default to home
    const from = location.state?.from?.pathname || "/";

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:3001/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Update localStorage with complete user info including role
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Redirect logic based on role
                if (data.user.role === 'admin') {
                    navigate('/admin', { replace: true });
                } else {
                    // Redirect back to where they came from (or home)
                    navigate(from, { replace: true });
                }
            } else {
                setError(data.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง');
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
                <h1 className="auth-title">เข้าสู่ระบบ</h1>
                
                {error && <div className="error-message">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-group">
                        <label htmlFor="username">อีเมล</label>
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
                            placeholder="กรอกรหัสผ่านของคุณ"
                            value={formData.password}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    
                    <button type="submit" className="lr-btn auth-btn" disabled={isLoading}>
                        {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
                    </button>
                </form>

                <div className="auth-links">
                    ยังไม่มีบัญชีผู้ใช้? 
                    <Link to="/register">สมัครสมาชิกที่นี่</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
