import React from 'react';
import './AboutUs.css';
import { Link } from 'react-router-dom';

import logo from './assets/رواد.png'; 
import aboutImg from './assets/28.png'; 

import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png';  
import emailIcon from './assets/email.png';

const AboutUs = () => {
  return (
    <div className="about-page-wrapper">

      <nav className="navbar">
        <div className="logo">
          <Link to="/"><img src={logo} alt="رواد" /></Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">الرئيسية</Link></li>
          <li><Link to="/consultation">خدماتنا</Link></li>
          <li className="active"><Link to="/about">من نحن</Link></li>
          <li><Link to="/contact">تواصل معنا</Link></li>
        </ul>
        <div className="nav-button">
          <button className="btn-consult">استشارة مجانية !</button>
        </div>
      </nav>

      <section className="about-intro">
        <div className="about-intro-container">
        
          <div className="about-intro-image">
            <div className="image-wrapper">
              <img src={aboutImg} alt="من نحن - رواد" />
              <div className="decor-circle"></div>
            </div>
          </div>

    
          <div className="about-intro-text">
            <span className="subtitle-about">- من نحن ؟</span>
            <h2 className="main-title-about">منصة <span>رواد</span></h2>
            <p className="description-about">
              رواد هي منصة رقمية متكاملة تهدف إلى مساعدة الشركات الصغيرة 
              والمتوسطة، ورواد الأعمال، ومدراء التسويق على بناء حضور رقمي قوي 
              وفعال. توفر المنصة خدمات تصميم وتطوير المواقع الإلكترونية، 
              تطوير تطبيقات الجوال، إدارة صفحات السوشيال ميديا، إدارة الحملات 
              الترويجية، وتحسين محركات البحث (SEO)، مع التركيز على تقديم نتائج 
              ملموسة وقابلة للقياس.
            </p>
          </div>
        </div>
      </section>



      
      
      <section className="newsletter-section">
      
        <div className="decor-left-lines"></div>
        <div className="decor-right-circle"></div>
        <div className="decor-bottom-dots"></div>
      
        <div className="newsletter-container">
          <h2 className="newsletter-h2">هل تريد ان تصلك عروضنا ؟</h2>
          
          <div className="subscribe-box">
      
            <button className="btn-dark-blue">انضم الينا</button>
      
            <input 
              type="email" 
              placeholder="البريد الالكتروني" 
              className="input-light-gray" 
            />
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

export default AboutUs;