import React from 'react';
import './Products1.css'; // الحفاظ على التناسق مع باقي الصفحات
import { Link } from 'react-router-dom';


import logo from './assets/رواد.png'; 

import img1 from './assets/22.png'; 
import img2 from './assets/23.png';
import img3 from './assets/24.png';
import img4 from './assets/25.png';
import img5 from './assets/26.png';
import img6 from './assets/27.png';

import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png';  
import emailIcon from './assets/email.png';

const Products5 = () => {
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
          <span className="badge">- تحسين محركات البحث SEO</span>
          <h1>خدمة SEO تضمن لموقعك الظهور في المكان الصحيح أمام الجمهور الصحيح!</h1>
        </div>

        <div className="gallery-grid">
          <div className="grid-box box-pink"><img src={img1} alt="seo-1" /></div>
          <div className="grid-box box-blue"><img src={img2} alt="seo-2" /></div>
          <div className="grid-box box-purple"><img src={img3} alt="seo-3" /></div>
          <div className="grid-box box-yellow"><img src={img4} alt="seo-4" /></div>
          <div className="grid-box box-soft-pink"><img src={img5} alt="seo-5" /></div>
          <div className="grid-box box-black"><img src={img6} alt="seo-6" /></div>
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
          <div className="service-card">إدارة الحملات الترويجية</div>
          <div className="service-card">إنشاء المواقع الالكترونية</div>

          <Link to="/products5" className="service-link-active wide-card">
            <div className="service-card marketing-card">تحسين محركات البحث SEO</div>
          </Link>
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

export default Products5;