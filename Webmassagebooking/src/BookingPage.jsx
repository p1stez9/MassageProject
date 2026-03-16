import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BookingPage.css';

const BookingPage = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isBooked, setIsBooked] = useState(false);

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    // Prevent selecting past dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (newDate >= today) {
      setSelectedDate(newDate);
      setSelectedTime(null); // Reset time when date changes
    }
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const totalDays = daysInMonth(year, month);
    const firstDay = firstDayOfMonth(year, month);
    
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Empty slots for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
       days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Days of the month
    for (let i = 1; i <= totalDays; i++) {
        const dateStr = new Date(year, month, i);
        const isPast = dateStr < today;
        const isSelected = selectedDate && dateStr.getTime() === selectedDate.getTime();
        const isToday = today.getTime() === dateStr.getTime();

        days.push(
            <div 
                key={i} 
                className={`calendar-day ${isPast ? 'disabled' : ''} ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                onClick={() => handleDateClick(i)}
            >
                {i}
            </div>
        );
    }
    return days;
  };

  const renderTimeSlots = () => {
    const slots = [];
    for (let hour = 10; hour <= 20; hour++) {
        const timeString = `${hour}:00`;
        const isSelected = selectedTime === timeString;
        // In a real app, disabled state logic would go here
        slots.push(
            <button 
                key={timeString} 
                className={`time-btn ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedTime(timeString)}
            >
                {timeString}
            </button>
        );
    }
    return slots;
  };

  const handleBooking = () => {
      if (selectedDate && selectedTime) {
          navigate('/booking/details', { 
              state: { 
                  date: selectedDate.toISOString(), 
                  time: selectedTime 
              } 
          });
      }
  };

  const monthNames = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

  return (
    <div className="booking-page">
      <nav className="lr-nav nav-scrolled">
        <div className="nav-wrapper">
          <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
             <span className="logo-brand">หมอลักษณ์</span>
             <span className="logo-sub">นวดแผนไทย</span>
          </div>
          <div className="nav-links">
            <button className="book-btn" onClick={() => navigate('/')}>
              กลับหน้าแรก
            </button>
          </div>
        </div>
      </nav>
      <div className="booking-container fade-in visible">
        <h1 className="booking-title">เลือกวันและเวลาที่ต้องการรับบริการ</h1>
        
        <div className="booking-grid">
            <div className="calendar-section">
                <div className="calendar-header">
                    <button onClick={handlePrevMonth} className="month-nav-btn">&lt;</button>
                    <h3>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear() + 543}</h3>
                    <button onClick={handleNextMonth} className="month-nav-btn">&gt;</button>
                </div>
                <div className="calendar-weekdays">
                    <div>อา</div><div>จ</div><div>อ</div><div>พ</div><div>พฤ</div><div>ศ</div><div>ส</div>
                </div>
                <div className="calendar-grid">
                    {renderCalendar()}
                </div>
            </div>

            <div className="time-section">
                {selectedDate ? (
                    <>
                        <h3 className="time-header">เวลาที่เปิดรับจอง <br/><span>{selectedDate.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric'})}</span></h3>
                        <div className="time-grid">
                            {renderTimeSlots()}
                        </div>
                        {selectedTime && (
                           <div className="booking-summary fade-in visible">
                               <p>สรุปการจอง: {selectedDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })} เวลา {selectedTime} น.</p>
                               <button className="lr-btn confirm-btn" onClick={handleBooking}>ยืนยันการจองคิว</button>
                           </div>
                        )}
                    </>
                ) : (
                    <div className="time-placeholder">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{opacity: 0.3, marginBottom: '20px'}}>
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <p>กรุณาเลือกวันที่ต้องการในปฏิทิน</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
