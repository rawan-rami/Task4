import React from 'react';
import './ContactUs.css';
import { Link } from 'react-router-dom';

import logo from './assets/رواد.png';
import mapImg from './assets/map.png'; 
import locationIcon from './assets/29.png'; 
import phoneIcon from './assets/30.png';
import mailIcon from './assets/31.png';


import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png';  
import emailIcon from './assets/email.png';

const ContactUs = () => {
  return (
    <div className="contact-page">
   
      <nav className="navbar">
        <div className="logo">
          <Link to="/"><img src={logo} alt="رواد" /></Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">الرئيسية</Link></li>
          <li><Link to="/consultation">خدماتنا</Link></li>
          <li><Link to="/about">من نحن</Link></li>
          <li className="active"><Link to="/contactus">تواصل معنا</Link></li>
        </ul>
        <div className="nav-button">
          <button className="btn-consult">استشارة مجانية !</button>
        </div>
      </nav>

     
      <section className="contact-main-section">
        <div className="contact-card-container">
          
        
          <div className="contact-form-side">
            <h2>تواصل معنا !</h2>
            <p>نحن هنا لمساعدتك، فلا تتردد في التواصل والاستفسار !</p>
            
            <form className="actual-form">
              <input type="text" placeholder="ادخل اسمك من فضلك" />
              <input type="email" placeholder="أدخل البريد الالكتروني" />
              <textarea placeholder="أكتب رسالتك..."></textarea>
              <button type="submit" className="btn-send">أرسل</button>
            </form>
          </div>

          <div className="contact-info-side">
            <div className="map-placeholder">
              <img src={mapImg} alt="موقعنا في غزة" className="map-img" />
            </div>
            
            <div className="contact-details-list">
              <div className="detail-item">
                <span>فلسطين، غزة</span>
                <img src={locationIcon} alt="location" />
              </div>
              <div className="detail-item">
                <span>+972 59-208-9037</span>
                <img src={phoneIcon} alt="phone" />
              </div>
              <div className="detail-item">
                <span>qasembahaa2003@gmail.com</span>
                <img src={mailIcon} alt="mail" />
              </div>
            </div>
          </div>
        </div>
      </section>




<footer className="main-footer">
  <div className="footer-container">
    
    <div className="footer-links-wrapper">
      <div className="footer-col">
        <h3>الشركة</h3>
        <ul>
          <li>سياسة الخصوصية</li>
          <li>البنود و الظروف</li>
        </ul>
        <h3 className="sub-h">مجتمعنا</h3>
        <ul>
          <li>مساعدة</li>
          <li>الاستشارات المجانية</li>
          <li>البريد الالكتروني</li>
        </ul>
      </div>
      <div className="footer-col">
        <h3>الصفحات</h3>
        <ul>
          <li>الرئيسية</li>
          <li>خدماتنا</li>
          <li>تواصل معنا</li>
          <li>من نحن</li>
        </ul>
      </div>
    </div>
    <div className="footer-brand-wrapper">
      <img src={logo} alt="رواد" className="footer-logo" />
      <p className="footer-desc">
        نجمع بين قوة الابتكار والتكنولوجيا لنقدم حلولاً رقمية متكاملة، 
        نتمتع بفريق عمل متخصص ومؤهل لنكون جناحك التقني!
      </p>
      
      <div className="footer-social-images">
  
      <img src={instagramIcon} alt="instagram" className="social-img" />
      <img src={emailIcon} alt="email" className="social-img" />    
      <img src={facebookIcon} alt="facebook" className="social-img" />
      <img src={whatsappIcon} alt="whatsapp" className="social-img" />
 
      </div>
    </div>

  </div>
</footer>




    </div>
  );
};

export default ContactUs;