import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [therapists, setTherapists] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' or 'therapists'
    
    // Therapist Form State
    const [therapistForm, setTherapistForm] = useState({
        name: '',
        specialty: '',
        experience: '',
        image: null
    });
    const [isSavingTherapist, setIsSavingTherapist] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        
        fetchBookings();
        fetchTherapists();
    }, [navigate]);

    const fetchBookings = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/admin/bookings');
            const data = await response.json();
            
            if (response.ok && data.success) {
                setBookings(data.bookings);
            }
        } catch (error) {
            console.error('Error fetching admin bookings:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchTherapists = async () => {
        try {
            const response = await fetch('http://localhost:3001/api/therapists');
            const data = await response.json();
            
            if (response.ok && data.success) {
                setTherapists(data.therapists);
            }
        } catch (error) {
            console.error('Error fetching therapists:', error);
        }
    };

    const handleStatusChange = async (bookingId, newStatus) => {
        try {
            const response = await fetch(`http://localhost:3001/api/admin/bookings/${bookingId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                setBookings(bookings.map(b => 
                    b.id === bookingId ? { ...b, status: newStatus } : b
                ));
            } else {
                alert(data.message || 'เกิดข้อผิดพลาดในการอัปเดตสถานะ');
            }
        } catch (error) {
            console.error('Error updating status:', error);
            alert('ไม่สามารถติดต่อเซิร์ฟเวอร์ได้');
        }
    };

    const handleAddTherapist = async (e) => {
        e.preventDefault();
        setIsSavingTherapist(true);
        
        const formData = new FormData();
        formData.append('name', therapistForm.name);
        formData.append('specialty', therapistForm.specialty);
        formData.append('experience', therapistForm.experience);
        formData.append('image', therapistForm.image);

        try {
            const response = await fetch('http://localhost:3001/api/admin/therapists', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                alert('เพิ่มข้อมูลหมอนวดเรียบร้อยแล้ว');
                setTherapistForm({ name: '', specialty: '', experience: '', image: null });
                document.getElementById('therapist-image').value = '';
                fetchTherapists(); // Refresh list
            } else {
                alert(data.message || 'เกิดข้อผิดพลาดในการเพิ่มหมอนวด');
            }
        } catch (error) {
            console.error('Error adding therapist:', error);
            alert('ไม่สามารถติดต่อเซิร์ฟเวอร์ได้');
        } finally {
            setIsSavingTherapist(false);
        }
    };

    const handleDeleteTherapist = async (id) => {
        if (!window.confirm('คุณต้องการลบข้อมูลหมอนวดคนนี้ใช่หรือไม่?')) return;

        try {
            const response = await fetch(`http://localhost:3001/api/admin/therapists/${id}`, {
                method: 'DELETE'
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                alert('ลบข้อมูลหมอนวดเรียบร้อยแล้ว');
                fetchTherapists(); // Refresh list
            } else {
                alert(data.message || 'เกิดข้อผิดพลาดในการลบ');
            }
        } catch (error) {
            console.error('Error deleting therapist:', error);
            alert('ไม่สามารถติดต่อเซิร์ฟเวอร์ได้');
        }
    };

    const getStatusClass = (status) => {
        if (status === 'รอรับบริการ') return 'status-waiting';
        if (status === 'เสร็จสิ้น') return 'status-completed';
        if (status === 'ยกเลิก') return 'status-cancelled';
        return '';
    };

    return (
        <div className="admin-page">
            <nav className="lr-nav nav-scrolled">
                <div className="nav-wrapper">
                    <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <span className="logo-brand">หมอลักษณ์</span>
                        <span className="logo-sub">ระบบผู้ดูแลระบบ (Admin)</span>
                    </div>
                    <div className="nav-links">
                        <button className="book-btn" onClick={() => navigate('/')}>กลับหน้าแรก</button>
                    </div>
                </div>
            </nav>

            <div className="admin-container fade-in visible">
                <div className="admin-header">
                    <h2>แดชบอร์ดผู้ดูแลระบบ</h2>
                    <p>จัดการคิวและข้อมูลหมอนวดบนหน้าเว็บไซต์</p>
                </div>
                
                <div className="admin-tabs" style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
                    <button 
                        className={`lr-btn ${activeTab === 'bookings' ? '' : 'btn-outline'}`}
                        onClick={() => setActiveTab('bookings')}
                        style={{ background: activeTab === 'bookings' ? 'var(--lr-primary)' : 'transparent', color: activeTab === 'bookings' ? 'white' : 'var(--lr-primary)', border: '1px solid var(--lr-primary)' }}
                    >
                        จัดการการจอง
                    </button>
                    <button 
                        className={`lr-btn ${activeTab === 'therapists' ? '' : 'btn-outline'}`}
                        onClick={() => setActiveTab('therapists')}
                        style={{ background: activeTab === 'therapists' ? 'var(--lr-primary)' : 'transparent', color: activeTab === 'therapists' ? 'white' : 'var(--lr-primary)', border: '1px solid var(--lr-primary)' }}
                    >
                        จัดการหมอนวด
                    </button>
                </div>

                <div className="admin-content">
                    {activeTab === 'bookings' && (
                        <>
                            {isLoading ? (
                                <div className="loading-state">กำลังโหลดข้อมูล...</div>
                            ) : bookings.length === 0 ? (
                                <div className="empty-state">ไม่มีรายการจองในระบบ</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>รหัสการจอง</th>
                                                <th>วันที่ / เวลา</th>
                                                <th>ชื่อลูกค้า</th>
                                                <th>จำนวนชั่วโมง</th>
                                                <th>ยอดเงิน</th>
                                                <th>สลิป</th>
                                                <th>สถานะ</th>
                                                <th>จัดการ</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bookings.map((booking) => {
                                                const bDate = new Date(booking.date);
                                                return (
                                                    <tr key={booking.id}>
                                                        <td>#{booking.id.split('-')[1]}</td>
                                                        <td>
                                                            {bDate.toLocaleDateString('th-TH')} <br/>
                                                            <span style={{color: 'var(--lr-text-light)'}}>{booking.time} น.</span>
                                                        </td>
                                                        <td>{booking.customerName}</td>
                                                        <td>{booking.duration} ชม.</td>
                                                        <td>฿{booking.amount?.toLocaleString() || (booking.duration * 500).toLocaleString()}</td>
                                                        <td>
                                                            <a href={`http://localhost:3001/uploads/${booking.slipImage}`} target="_blank" rel="noreferrer" className="view-slip-link">
                                                                ดูสลิป
                                                            </a>
                                                        </td>
                                                        <td>
                                                            <span className={`status-badge ${getStatusClass(booking.status)}`}>
                                                                {booking.status}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="action-buttons">
                                                                {booking.status === 'รอรับบริการ' && (
                                                                    <>
                                                                        <button className="action-btn btn-complete" onClick={() => handleStatusChange(booking.id, 'เสร็จสิ้น')}>
                                                                            รับบริการแล้ว
                                                                        </button>
                                                                        <button className="action-btn btn-cancel" onClick={() => handleStatusChange(booking.id, 'ยกเลิก')}>
                                                                            ยกเลิกคิว
                                                                        </button>
                                                                    </>
                                                                )}
                                                                {booking.status !== 'รอรับบริการ' && (
                                                                     <span style={{fontSize: '0.85rem', color: 'var(--lr-text-light)'}}>จัดการแล้ว</span>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}
                    
                    {activeTab === 'therapists' && (
                        <div className="therapists-admin-section" style={{display: 'flex', gap: '30px', flexWrap: 'wrap'}}>
                            <div className="add-therapist-form" style={{flex: '1', minWidth: '300px', background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)'}}>
                                <h3 style={{marginBottom: '20px'}}>เพิ่มข้อมูลหมอนวด</h3>
                                <form onSubmit={handleAddTherapist} style={{display: 'flex', flexDirection: 'column', gap: '15px'}}>
                                    <div>
                                        <label style={{display: 'block', marginBottom: '5px', fontWeight: '500'}}>ชื่อหมอนวด</label>
                                        <input 
                                            type="text" 
                                            className="auth-input" 
                                            required 
                                            placeholder="ตัวอย่าง: หมอนิด"
                                            value={therapistForm.name}
                                            onChange={(e) => setTherapistForm({...therapistForm, name: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label style={{display: 'block', marginBottom: '5px', fontWeight: '500'}}>ความเชี่ยวชาญ / บทบาท</label>
                                        <input 
                                            type="text" 
                                            className="auth-input" 
                                            required 
                                            placeholder="ตัวอย่าง: นวดจับเส้น"
                                            value={therapistForm.specialty}
                                            onChange={(e) => setTherapistForm({...therapistForm, specialty: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label style={{display: 'block', marginBottom: '5px', fontWeight: '500'}}>ประสบการณ์</label>
                                        <input 
                                            type="text" 
                                            className="auth-input" 
                                            required 
                                            placeholder="ตัวอย่าง: ประสบการณ์ 10 ปี"
                                            value={therapistForm.experience}
                                            onChange={(e) => setTherapistForm({...therapistForm, experience: e.target.value})}
                                        />
                                    </div>
                                    <div>
                                        <label style={{display: 'block', marginBottom: '5px', fontWeight: '500'}}>รูปภาพ (หน้าตรง)</label>
                                        <input 
                                            type="file" 
                                            id="therapist-image"
                                            className="auth-input" 
                                            required 
                                            accept="image/*"
                                            onChange={(e) => setTherapistForm({...therapistForm, image: e.target.files[0]})}
                                        />
                                    </div>
                                    <button type="submit" className="lr-btn" disabled={isSavingTherapist}>
                                        {isSavingTherapist ? 'กำลังบันทึก...' : 'เพิ่มหมอนวด'}
                                    </button>
                                </form>
                            </div>
                            
                            <div className="therapists-list" style={{flex: '2', minWidth: '300px'}}>
                                <h3 style={{marginBottom: '20px'}}>รายการหมอนวดปัจจุบัน</h3>
                                {therapists.length === 0 ? (
                                    <div className="empty-state">ยังไม่มีข้อมูลหมอนวดในระบบ</div>
                                ) : (
                                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px'}}>
                                        {therapists.map(therapist => (
                                            <div key={therapist.id} style={{background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column'}}>
                                                <img 
                                                    src={`http://localhost:3001/uploads/${therapist.image}`} 
                                                    alt={therapist.name} 
                                                    style={{width: '100%', height: '180px', objectFit: 'cover'}}
                                                />
                                                <div style={{padding: '15px', display: 'flex', flexDirection: 'column', flex: '1'}}>
                                                    <h4 style={{margin: '0 0 5px 0', fontSize: '1.1rem'}}>{therapist.name}</h4>
                                                    <p style={{margin: '0 0 5px 0', color: 'var(--lr-primary)', fontSize: '0.9rem'}}>{therapist.specialty}</p>
                                                    <p style={{margin: '0 0 15px 0', color: 'var(--lr-text-light)', fontSize: '0.85rem'}}>{therapist.experience}</p>
                                                    <button 
                                                        onClick={() => handleDeleteTherapist(therapist.id)}
                                                        style={{marginTop: 'auto', background: '#fee2e2', color: '#dc2626', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500'}}
                                                    >
                                                        ลบข้อมูล
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
