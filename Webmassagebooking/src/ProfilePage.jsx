import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';
import TicketComponent from './TicketComponent';

const ProfilePage = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedTicket, setSelectedTicket] = useState(null);

    useEffect(() => {
        // Check authentication
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        fetchBookings(parsedUser.id);
    }, [navigate]);

    const fetchBookings = async (userId) => {
        try {
            const response = await fetch(`http://localhost:3001/api/user/${userId}/bookings`);
            const data = await response.json();
            
            if (response.ok && data.success) {
                setBookings(data.bookings);
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    const getStatusClass = (status) => {
        if (status === 'รอรับบริการ') return 'status-waiting';
        if (status === 'เสร็จสิ้น') return 'status-completed';
        if (status === 'ยกเลิก') return 'status-cancelled';
        return '';
    };

    if (!user) return null;

    return (
        <div className="profile-page">
            <nav className="lr-nav nav-scrolled">
                <div className="nav-wrapper">
                    <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <span className="logo-brand">หมอลักษณ์</span>
                        <span className="logo-sub">นวดแผนไทย</span>
                    </div>
                    <div className="nav-links">
                        <span style={{ color: 'var(--lr-text-dark)', marginRight: '15px' }}>
                            โปรไฟล์ของคุณ
                        </span>
                        <button className="book-btn" onClick={() => navigate('/')}>กลับหน้าแรก</button>
                    </div>
                </div>
            </nav>

            <div className="profile-container fade-in visible">
                <div className="profile-header">
                    <div className="profile-avatar">
                        {user.fullName.charAt(0)}
                    </div>
                    <div className="profile-info">
                        <h2>{user.fullName}</h2>
                        <p>{user.username}</p>
                        <button className="logout-btn-sm" onClick={handleLogout}>ออกจากระบบ</button>
                    </div>
                </div>

                <div className="profile-content">
                    <h3>ประวัติการจองของคุณ</h3>
                    <div className="divider-sm" style={{marginBottom: '20px'}}></div>
                    
                    {isLoading ? (
                        <div className="loading-state">กำลังโหลดข้อมูล...</div>
                    ) : bookings.length === 0 ? (
                        <div className="empty-state">
                            <p>ยังไม่มีประวัติการจองบริการ</p>
                            <button className="lr-btn" onClick={() => navigate('/booking')} style={{marginTop: '15px'}}>
                                จองคิวตอนนี้
                            </button>
                        </div>
                    ) : (
                        <div className="bookings-list">
                            {bookings.map((booking) => {
                                const bDate = new Date(booking.date);
                                return (
                                    <div key={booking.id} className="booking-card">
                                        <div className="booking-status">
                                            <span className={`status-badge ${getStatusClass(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                        <div className="booking-details">
                                            <div className="b-header">
                                                <h4>การจอง #{booking.id.split('-')[1]}</h4>
                                                <span className="b-amount">฿{booking.amount?.toLocaleString() || (booking.duration * 500).toLocaleString()}</span>
                                            </div>
                                            <div className="b-info-row">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                                <span>{bDate.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric'})}</span>
                                            </div>
                                            <div className="b-info-row">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                                <span>{booking.time} น. (เวลา {booking.duration} ชั่วโมง)</span>
                                            </div>
                                            <div className="b-info-row">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                                <span>ผู้รับบริการ: {booking.customerName}</span>
                                            </div>
                                            <div style={{marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #f0f0f0'}}>
                                                <button 
                                                    className="lr-btn" 
                                                    style={{width: '100%', padding: '10px'}}
                                                    onClick={() => setSelectedTicket(booking)}
                                                >
                                                    ดูตั๋วการจอง (e-Ticket)
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Ticket Modal */}
            {selectedTicket && (
                <div className="modal-overlay" onClick={() => setSelectedTicket(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={() => setSelectedTicket(null)}>✕</button>
                        <TicketComponent booking={selectedTicket} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
