import React from 'react';
import './Products2.css'; 
import { Link } from 'react-router-dom';


import logo from './assets/رواد.png'; 
import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png'; 
import emailIcon from './assets/email.png';


import img1 from './assets/10.png'; 
import img2 from './assets/11.png';
import img3 from './assets/12.png';
import img4 from './assets/13.png';
import img5 from './assets/14.png';
import img6 from './assets/15.png';

const Products2 = () => {
  return (
    <div className="products-container">
     
      <nav className="navbar">
        <div className="logo">
          <Link to="/"><img src={logo} alt="رواد" /></Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">الرئيسية</Link></li>
          <li className="active"><Link to="/consultation">خدماتنا</Link></li>
                <li><Link to="/about">من نحن</Link></li>
         <li><Link to="/contact">تواصل معنا</Link></li>
        </ul>
        <div className="nav-button">
          <button className="btn-consult">استشارة مجانية !</button>
        </div>
      </nav>

      
      <section className="hero-marketing">
        <div className="text-side">
          <span className="badge">- إدارة صفحات السوشيال ميديا</span>
          <h1>تصاميم سوشيال ميديا المميزة سبب في جذب المتابعين لمنتجاتك</h1>
        </div>

        <div className="gallery-grid">
          <div className="grid-box box-pink"><img src={img1} alt="social-1" /></div>
          <div className="grid-box box-blue"><img src={img2} alt="social-2" /></div>
          <div className="grid-box box-purple"><img src={img3} alt="social-3" /></div>
          <div className="grid-box box-yellow"><img src={img4} alt="social-4" /></div>
          <div className="grid-box box-soft-pink"><img src={img5} alt="social-5" /></div>
          <div className="grid-box box-black"><img src={img6} alt="social-6" /></div>
        </div>
      </section>

<div className="services-grid">
          
          <div className="service-card">التسويق الالكتروني</div>

          
          <Link to="/products2" className="service-link-active">
            <div className="service-card marketing-card">إدارة صفحات سوشيال ميديا</div>
          </Link>

          <div className="service-card">إدارة الحملات الترويجية</div>
          <div className="service-card">إنشاء المواقع الالكترونية</div>
          <div className="service-card wide-card">تحسين محركات البحث SEO</div>
        </div>

     
      <section className="newsletter-section">
        <div className="newsletter-container">
          <h2 className="newsletter-h2">هل تريد ان تصلك عروضنا ؟</h2>
          <div className="subscribe-box">
            <button className="btn-dark-blue">انضم الينا</button>
            <input type="email" placeholder="البريد الالكتروني" className="input-light-gray" />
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
              </ul>
            </div>
            <div className="footer-col">
              <h3>الصفحات</h3>
              <ul>
                <li>الرئيسية</li>
                <li>خدماتنا</li>
              </ul>
            </div>
          </div>
          <div className="footer-brand-wrapper">
            <img src={logo} alt="رواد" className="footer-logo" />
            <p className="footer-desc">نجمع بين قوة الابتكار والتكنولوجيا لنقدم حلولاً رقمية متكاملة.</p>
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

export default Products2;