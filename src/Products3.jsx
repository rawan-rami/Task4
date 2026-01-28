import React from 'react';
import './Products3.css'; 
import { Link } from 'react-router-dom';

// استيراد اللوجو الأساسي
import logo from './assets/رواد.png'; 

import img1 from './assets/16.png'; 
import img2 from './assets/17.png';
import img3 from './assets/18.png';
import img4 from './assets/19.png';
import img5 from './assets/20.png';
import img6 from './assets/21.png';

import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png';  
import emailIcon from './assets/email.png';

const Products3 = () => {
  return (
    <div className="products-container">
      {/* الناف بار */}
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
          <span className="badge">- إدارة الحملات الترويجية</span>
          <h1>إدارة الحملات الترويجية تضمن
                              استثمار ميزانيتك الإعلانية بأفضل النتائج!</h1>
        </div>

        <div className="gallery-grid">
          <div className="grid-box box-pink"><img src={img1} alt="ads-1" /></div>
          <div className="grid-box box-blue"><img src={img2} alt="ads-2" /></div>
          <div className="grid-box box-purple"><img src={img3} alt="ads-3" /></div>
          <div className="grid-box box-yellow"><img src={img4} alt="ads-4" /></div>
          <div className="grid-box box-soft-pink"><img src={img5} alt="ads-5" /></div>
          <div className="grid-box box-black"><img src={img6} alt="ads-6" /></div>
        </div>
      </section>

    
      <section className="services-section">
        <div className="section-header">
          <span className="sub-title">- خدماتنا</span>
          <h2 className="main-title">تفقد خدماتنا المميزة و الرائدة في مجال التسويق الرقمي !</h2>
        </div>

        <div className="services-grid">
          <div className="service-card">التسويق الالكتروني</div>
          <div className="service-card">إدارة صفحات سوشيال ميديا</div>

        
          <Link to="/products3" className="service-link-active">
            <div className="service-card marketing-card">إدارة الحملات الترويجية</div>
          </Link>
          
          <div className="service-card">إنشاء المواقع الالكترونية</div>
          <div className="service-card wide-card">تحسين محركات البحث SEO</div>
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

export default Products3;