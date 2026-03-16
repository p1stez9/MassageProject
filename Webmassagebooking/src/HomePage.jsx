import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [user, setUser] = React.useState(null);
  const [therapists, setTherapists] = React.useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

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
    fetchTherapists();

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const elements = document.querySelectorAll('.fade-in');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingClick = () => {
    if (user) {
      navigate('/booking');
    } else {
      navigate('/login', { state: { from: { pathname: '/booking' } } });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <div className="lets-relax-home">
      <nav className={`lr-nav ${isScrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-wrapper">
          <div className="nav-logo">
             <span className="logo-brand">หมอลักษณ์</span>
             <span className="logo-sub">นวดแผนไทย</span>
          </div>
          <div className="nav-links">
            <a href="#about">เกี่ยวกับเรา</a>
            <a href="#therapists">ข้อมูลหมอนวด</a>
            
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {user.role === 'admin' && (
                  <button 
                    onClick={() => navigate('/admin')}
                    style={{ 
                      background: 'none', 
                      border: 'none',
                      color: 'var(--lr-text-dark)',
                      fontSize: '1rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      fontFamily: 'inherit'
                    }}
                  >
                    การจัดการ
                  </button>
                )}
                
                <button 
                  onClick={() =>navigate('/profile')}
                  style={{ 
                    background: 'none', 
                    border: 'none',
                    color: 'var(--lr-text-dark)',
                    fontSize: '1rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  โปรไฟล์
                </button>
                <button 
                  onClick={handleLogout} 
                  style={{ 
                    background: 'none', 
                    border: '1px solid ' + 'var(--lr-primary)', 
                    color: 'var(--lr-primary)',
                    padding: '6px 15px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontFamily: 'inherit'
                  }}
                >
                  ออกจากระบบ
                </button>
              </div>
            ) : (
                <button 
                  onClick={() => navigate('/login')} 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--lr-text-dark)',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '500',
                    fontFamily: 'inherit'
                  }}
                >
                  เข้าสู่ระบบ
                </button>
            )}

            <button className="book-btn" onClick={handleBookingClick}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}>
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              จองคิว
            </button>
          </div>
        </div>
      </nav>

      <header className="lr-hero">
        <div className="lr-hero-bg">
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop" alt="Thai Massage" />
        </div>
        <div className="lr-hero-content fade-in">
          <h5>สัมผัสความผ่อนคลายที่แท้จริง</h5>
          <h1>นวด<br/>เพื่อสุขภาพ</h1>
          <button className="lr-btn" onClick={handleBookingClick}>จองเลย</button>
        </div>
      </header>

      <section id="about" className="lr-section intro-section">
        <div className="lr-container fade-in">
          <div className="intro-text">
            <h2>เกี่ยวกับเรา</h2>
            <div className="divider"></div>
            <p>
              หมอลักษณ์นวดแผนไทย ให้บริการนวดผ่อนคลายในบรรยากาศที่เงียบสงบและเป็นส่วนตัว 
              ด้วยทักษะการนวดที่สืบทอดมายาวนาน เรามุ่งเน้นการดูแลสุขภาพแบบองค์รวม 
              เพื่อให้คุณได้พักผ่อนอย่างเต็มที่ทั้งร่างกายและจิตใจ
            </p>
          </div>
        </div>
      </section>

      <section id="therapists" className="lr-section therapists-section">
        <div className="lr-container">
          <div className="section-header fade-in">
             <h2>หมอแผนไทยมืออาชีพ</h2>
             <p>ทีมงานผู้เชี่ยวชาญของเราพร้อมดูแลคุณ</p>
          </div>
          
          <div className="therapist-carousel-lr">
            {therapists.length > 0 ? (
                therapists.map(therapist => (
                    <div key={therapist.id} className="lr-card fade-in visible">
                      <div className="card-image">
                        <img src={`http://localhost:3001/uploads/${therapist.image}`} alt={therapist.name} />
                      </div>
                      <div className="card-content">
                        <h3>{therapist.name}</h3>
                        <p className="role">{therapist.specialty}</p>
                        <div className="divider-sm"></div>
                        <p className="exp">{therapist.experience}</p>
                      </div>
                    </div>
                ))
            ) : (
                <div style={{textAlign: 'center', width: '100%', padding: '20px', color: 'var(--lr-text-light)'}}>
                    ไม่มีข้อมูลหมอนวดในระบบ
                </div>
            )}
          </div>
        </div>
      </section>

      <footer id="contact" className="lr-footer">
        <div className="lr-container fade-in">
           <div className="footer-logo">หมอลักษณ์นวดแผนไทย</div>
           <p className="footer-address">123 ถนนแห่งความสุข กรุงเทพมหานคร | โทร: 02-123-4567</p>
           <div className="footer-links">
             <a href="#">หน้าแรก</a>
             <a href="#">บริการ</a>
             <a href="#">เกี่ยวกับเรา</a>
             <a href="#">ติดต่อ</a>
           </div>
           <p className="copyright">&copy; 2026 Mhor luck. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
