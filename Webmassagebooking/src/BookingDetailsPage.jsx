import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './BookingDetailsPage.css';
import TicketComponent from './TicketComponent';

const BookingDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [customerName, setCustomerName] = useState('');
  const [duration, setDuration] = useState(1); // Default 1 hour
  const [isQRView, setIsQRView] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);
  
  // New States for Slip Upload
  const [slipFile, setSlipFile] = useState(null);
  const [slipPreview, setSlipPreview] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Redirect back if no state is found
  useEffect(() => {
    if (!location.state || !location.state.date || !location.state.time) {
      navigate('/booking');
    }
  }, [location, navigate]);

  if (!location.state) return null;

  const { date, time } = location.state;
  const bookingDate = new Date(date);
  
  // Base price per hour in THB
  const pricePerHour = 500; 
  const totalPrice = duration * pricePerHour;

  const handleProceedToPayment = () => {
    if (!customerName.trim()) {
        alert("กรุณากรอกชื่อลูกค้า");
        return;
    }
    setIsQRView(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSlipFile(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setSlipPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearSlip = () => {
    setSlipFile(null);
    setSlipPreview(null);
  };

  const handleConfirmPayment = async () => {
    if (!slipFile) return;
    
    setIsVerifying(true);
    
    // Get user from localStorage
    const storedUser = localStorage.getItem('user');
    const user = storedUser ? JSON.parse(storedUser) : null;
    
    // Create form data to send file
    const formData = new FormData();
    formData.append('slip', slipFile);
    formData.append('amount', totalPrice);
    formData.append('date', date);
    formData.append('time', time);
    formData.append('duration', duration);
    if (user) {
        formData.append('userId', user.id);
        formData.append('customerName', customerName);
    } else {
        formData.append('customerName', customerName);
    }
    
    try {
        const response = await fetch('http://localhost:3001/api/verify-slip', {
            method: 'POST',
            body: formData,
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            setBookingDetails({
                id: data.data.bookingId,
                customerName: customerName,
                date: date,
                time: time,
                duration: duration,
                amount: totalPrice,
                status: 'รอรับบริการ'
            });
            setIsSuccess(true);
        } else {
            alert(data.message || 'รบกวนอัปโหลดใหม่อีกครั้ง');
        }
    } catch (error) {
        console.error("Payment verification failed:", error);
        alert("ไม่สามารถติดต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
        setIsVerifying(false);
    }
  };

  if (isSuccess) {
      return (
        <div className="details-page">
            <nav className="lr-nav nav-scrolled">
                <div className="nav-wrapper">
                    <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <span className="logo-brand">หมอลักษณ์</span>
                        <span className="logo-sub">นวดแผนไทย</span>
                    </div>
                </div>
            </nav>
            <div className="details-container success-container" style={{backgroundColor: '#f0f2f5', padding: '40px 20px'}}>
                <div style={{textAlign: 'center', marginBottom: '30px'}}>
                    <div className="success-icon" style={{margin: '0 auto 15px'}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#28a745" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                    </div>
                    <h2>ทำรายการสำเร็จ!</h2>
                    <p style={{color: 'var(--lr-text-light)'}}>ระบบได้ทำการบันทึกข้อมูลและตรวจสอบสลิปเรียบร้อยแล้ว</p>
                </div>
                
                <TicketComponent booking={bookingDetails} />

                <div style={{display: 'flex', justifyContent: 'center', marginTop: '30px', gap: '15px'}}>
                    <button className="book-btn" onClick={() => navigate('/profile')}>ดูประวัติการจอง</button>
                    <button className="lr-btn" onClick={() => navigate('/')}>กลับหน้าแรก</button>
                </div>
            </div>
        </div>
      );
  }

  if (isQRView) {
      return (
        <div className="details-page">
            <nav className="lr-nav nav-scrolled">
                <div className="nav-wrapper">
                    <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <span className="logo-brand">หมอลักษณ์</span>
                        <span className="logo-sub">นวดแผนไทย</span>
                    </div>
                </div>
            </nav>
            <div className="details-container qr-container">
                <h2>สแกนเพื่อชำระเงิน</h2>
                <p>ยอดชำระ: <strong className="highlight">{totalPrice.toLocaleString()} บาท</strong></p>
                
                <div className="qr-wrapper">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="PromptPay QR Code" className="qr-image" />
                    <div className="qr-info">
                        <p>พร้อมเพย์: 012-345-6789</p>
                        <p>ชื่อบัญชี: หมอลักษณ์ นวดแผนไทย</p>
                    </div>
                </div>
                
                <div className="slip-upload-section">
                    <h3 className="upload-title">แนบหลักฐานการโอนเงิน</h3>
                    
                    {!slipPreview ? (
                        <div className="upload-area">
                            <input 
                                type="file" 
                                id="slipUpload" 
                                accept="image/*" 
                                onChange={handleFileChange} 
                                className="upload-input" 
                            />
                            <label htmlFor="slipUpload" className="upload-label">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{marginBottom: '10px', color: 'var(--lr-primary)'}}>
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="17 8 12 3 7 8"></polyline>
                                    <line x1="12" y1="3" x2="12" y2="15"></line>
                                </svg>
                                <span>คลิกเพื่อแนบสลิป</span>
                            </label>
                        </div>
                    ) : (
                        <div className="preview-area">
                            <img src={slipPreview} alt="Slip Preview" className="slip-preview-img" />
                            <button className="book-btn remove-slip-btn" onClick={clearSlip} disabled={isVerifying}>
                                ✕ เปลี่ยนรูป
                            </button>
                        </div>
                    )}
                </div>

                <div className="qr-actions">
                    <button className="book-btn" style={{width: '100%', marginBottom: '15px'}} onClick={() => setIsQRView(false)} disabled={isVerifying}>
                        กลับไปแก้ไขข้อมูล
                    </button>
                    <button 
                        className="lr-btn" 
                        style={{width: '100%', opacity: (!slipFile || isVerifying) ? 0.6 : 1, cursor: (!slipFile || isVerifying) ? 'not-allowed' : 'pointer'}} 
                        onClick={handleConfirmPayment}
                        disabled={!slipFile || isVerifying}
                    >
                        {isVerifying ? 'กำลังตรวจสอบสลิป...' : 'ยืนยันการชำระเงิน'}
                    </button>
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="details-page">
      <nav className="lr-nav nav-scrolled">
        <div className="nav-wrapper">
          <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
             <span className="logo-brand">หมอลักษณ์</span>
             <span className="logo-sub">นวดแผนไทย</span>
          </div>
          <div className="nav-links">
            <button className="book-btn" onClick={() => navigate('/booking')}>
              ย้อนกลับ
            </button>
          </div>
        </div>
      </nav>
      
      <div className="details-container fade-in visible">
        <h1 className="details-title">รายละเอียดการจอง</h1>
        
        <div className="details-grid">
            {/* Left side: Form */}
            <div className="form-section">
                <div className="form-group">
                    <label htmlFor="customerName">ชื่อลูกค้า</label>
                    <input 
                        type="text" 
                        id="customerName" 
                        placeholder="กรอกชื่อของคุณ"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="custom-input"
                    />
                </div>
                
                <div className="form-group" style={{marginTop: '30px'}}>
                    <label>เลือกระยะเวลาการนวด (ชั่วโมง)</label>
                    <div className="duration-selector">
                        {[1, 2, 3].map(h => (
                            <button 
                                key={h}
                                className={`duration-btn ${duration === h ? 'selected' : ''}`}
                                onClick={() => setDuration(h)}
                            >
                                {h} ชม.
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right side: Summary */}
            <div className="summary-section">
                <h3>สรุปรายการ</h3>
                <div className="summary-card">
                    <div className="summary-row">
                        <span>วันที่</span>
                        <strong>{bookingDate.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric'})}</strong>
                    </div>
                    <div className="summary-row">
                        <span>เวลา</span>
                        <strong>{time} น.</strong>
                    </div>
                    <div className="summary-row">
                        <span>ชื่อลูกค้า</span>
                        <strong>{customerName || '-'}</strong>
                    </div>
                    <div className="summary-row">
                        <span>ระยะเวลา</span>
                        <strong>{duration} ชั่วโมง</strong>
                    </div>
                    
                    <div className="divider" style={{margin: '20px 0'}}></div>
                    
                    <div className="summary-row total">
                        <span>ยอดชำระสุทธิ</span>
                        <strong className="highlight">{totalPrice.toLocaleString()} บาท</strong>
                    </div>
                </div>

                <button 
                    className="lr-btn proceed-btn" 
                    onClick={handleProceedToPayment}
                    disabled={!customerName.trim()}
                >
                    ไปต่อเพื่อจ่ายเงิน
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsPage;
