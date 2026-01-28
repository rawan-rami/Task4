import React from 'react';
import './Consultation.css';
import logo from './assets/رواد.png'; 

import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png';  
import emailIcon from './assets/email.png';

import { Link } from 'react-router-dom';

const Consultation = () => {
  return (
    <div className="consultation-page">
      <nav className="navbar">
        <div className="logo">
          <Link to="/"><img src={logo} alt="رواد" /></Link>
        </div>

        <ul className="nav-links">
          <li><Link to="/" className="nav-item">الرئيسية</Link></li>
          <li className="active"><Link to="/consultation" className="nav-item">خدماتنا</Link></li>
          
          <li><Link to="/about">من نحن</Link></li> 
          
     <li><Link to="/contact">تواصل معنا</Link></li>
        
        </ul>

        <div className="nav-button">
          <button className="btn-consult">استشارة مجانية !</button>
        </div>
      </nav>


      <section className="services-section">
  <div className="section-header">
    <span className="sub-title">- خدماتنا</span>
    <h2 className="main-title">تفقد خدماتنا المميزة و الرائدة في مجال التسويق الرقمي !</h2>
  </div>

<div className="services-grid">
  {/* هان الربط لصفحة التسويق */}
  <Link to="/products1" className="service-card-link">
    <div className="service-card">التسويق الالكتروني</div>
  </Link>

{/* في ملف Consultation.jsx */}
<Link to="/products2" className="active-service-link">
  <div className="service-card social-card">إدارة صفحات سوشيال ميديا</div>
</Link>

<Link to="/products3" className="active-service-link">
<div className="service-card">إدارة الحملات الترويجية</div>
</Link>
  
  <Link to="/products4" className="active-service-link">  
  <div className="service-card">إنشاء المواقع الالكترونية</div>
   </Link>

  <Link to="/products5" className="active-service-link"> 
  <div className="service-card wide-card">تحسين محركات البحث SEO</div>
  </Link>

</div>
</section>



    <section className="services-section-teal">
  <div className="services-header">
    <span className="subtitle">- خدماتنا</span>
    <h2>يحتاج مشروعك الجديد إلى تسويق جيد ليصبح من مجرد فكرة إلى بداية مشرقة !</h2>
  </div>

  <div className="services-container">
    {[
      { title: "تحسين محركات البحث SEO", desc: "نرفع ظهور موقعك في نتائج البحث لزيادة الزيارات وتحقيق نمو مستدام." },
      { title: "إدارة الحملات الإعلانية", desc: "نخطط وننفذ حملات إعلانية مدروسة، تصل إلى جمهورك المستهدف." },
      { title: "إدارة حسابات التواصل", desc: "نصنع محتوى جذاب يعكس هوية علامتك التجارية، وندير حساباتك باحتراف." }
    ].map((service, i) => (
      <div key={i} className="service-card-teal">
        <div className="card-top">
          <hr className="teal-hr" />
          <span className="card-number">0{i + 1}</span>
        </div>
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        <button className="btn-order">اطلب تصميمك الآن !</button>
      </div>
    ))}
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

export default Consultation; 