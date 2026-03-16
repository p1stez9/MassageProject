import React from 'react';
import './TicketComponent.css';

const TicketComponent = ({ booking }) => {
  if (!booking) return null;

  // Provide sensible fallbacks if data is missing
  const bookingId = booking.id || booking.bookingId || 'BKG-00000000';
  const displayId = bookingId.split('-')[1] || bookingId;
  const customerName = booking.customerName || 'ผู้ใช้บริการ';
  const duration = booking.duration || 1;
  const amount = booking.amount || (duration * 500);
  const status = booking.status || 'รอรับบริการ';
  
  // Format Date
  let dateObj;
  try {
      dateObj = new Date(booking.date);
      // check invalid date
      if (isNaN(dateObj.getTime())) {
          dateObj = new Date();
      }
  } catch(e) {
      dateObj = new Date();
  }
  const formattedDate = dateObj.toLocaleDateString('th-TH', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric'
  });

  return (
    <div className="ticket-wrapper fade-in">
        <div className="ticket-card">
            {/* Top section: Header */}
            <div className="ticket-header">
                <div className="th-left">
                    <span className="th-brand">หมอลักษณ์</span>
                    <span className="th-sub">นวดแผนไทย</span>
                </div>
                <div className="th-right">
                    <span className="th-badge">{status}</span>
                </div>
            </div>

            {/* Middle section: Details */}
            <div className="ticket-body">
                <div className="tb-row">
                    <div className="tb-col">
                        <span className="tb-label">รหัสการจอง</span>
                        <span className="tb-value highlight-text">#{displayId}</span>
                    </div>
                </div>

                <div className="tb-row two-col">
                    <div className="tb-col">
                        <span className="tb-label">วันที่</span>
                        <span className="tb-value">{formattedDate}</span>
                    </div>
                    <div className="tb-col right-align">
                        <span className="tb-label">เวลา</span>
                        <span className="tb-value">{booking.time || '10:00'} น.</span>
                    </div>
                </div>

                <div className="tb-row">
                    <div className="tb-col">
                        <span className="tb-label">ชื่อลูกค้า</span>
                        <span className="tb-value">{customerName}</span>
                    </div>
                </div>

                <div className="tb-row two-col">
                    <div className="tb-col">
                        <span className="tb-label">ระยะเวลา</span>
                        <span className="tb-value">{duration} ชั่วโมง</span>
                    </div>
                    <div className="tb-col right-align">
                        <span className="tb-label">ยอดชำระ</span>
                        <span className="tb-value text-primary">฿{amount.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* Dashed line divider */}
            <div className="ticket-divider">
                <div className="td-hole-left"></div>
                <div className="td-line"></div>
                <div className="td-hole-right"></div>
            </div>

            {/* Bottom section: Footer */}
            <div className="ticket-footer">
                <div className="tf-barcode">
                    {/* Simulated Barcode using generic CSS blocks */}
                    <div className="barcode-line w-2"></div>
                    <div className="barcode-line w-1"></div>
                    <div className="barcode-line w-3"></div>
                    <div className="barcode-line w-1"></div>
                    <div className="barcode-line w-2"></div>
                    <div className="barcode-line w-4"></div>
                    <div className="barcode-line w-1"></div>
                    <div className="barcode-line w-2"></div>
                    <div className="barcode-line w-3"></div>
                    <div className="barcode-line w-1"></div>
                    <div className="barcode-line w-2"></div>
                </div>
                <p className="tf-instruction">โปรดแสดงตั๋วนี้แก่พนักงานต้อนรับเมื่อมาถึงร้าน</p>
                <p className="tf-thankyou">ขอบคุณที่ใช้บริการหมอลักษณ์นวดแผนไทย</p>
            </div>
        </div>
    </div>
  );
};

export default TicketComponent;
