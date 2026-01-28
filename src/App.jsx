import React from 'react';
import './App.css';
import logo from './assets/رواد.png'; 
import heroImg from './assets/1.png'; 
import whyUsImg from './assets/2.png'; 
import clientImg from './assets/3.png'; 

import whatsappIcon from './assets/whatsapp.png';
import facebookIcon from './assets/facebook.png';
import instagramIcon from './assets/instgram.png';  
import emailIcon from './assets/email.png';

import { Link } from 'react-router-dom';

function App() {
  return (
    <div className="index-page">
    
      <nav className="navbar">
        <div className="logo"><img src={logo} alt="رواد" /></div>
        <ul className="nav-links">
         <li className="active"><Link to="/" className="nav-item">الرئيسية</Link></li>
  <li><Link to="/consultation" className="nav-item">خدماتنا</Link></li>

       <li><Link to="/about">من نحن</Link></li>
         <li><Link to="/contact">تواصل معنا</Link></li>
        </ul>
        <div className="nav-button">
          <button className="btn-consult">استشارة مجانية !</button>
        </div>
      </nav>

  
      <header className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h2>منصة رواد</h2>
            <p>نجمع بين قوة الابتكار والتكنولوجيا لنقدم حلولاً رقمية متكاملة نتمتع بفريق عمل متخصص ومؤهل لنكون جناحك التقني!</p>
            <button className="btn-join">انضم إلينا!</button>
          </div>
          <div className="hero-image"><img src={heroImg} alt="Team" /></div>
        </div>
      </header>


      <section className="services-section">
        <div className="services-header">
          <span className="subtitle">- خدماتنا</span>
          <h2>يحتاج مشروعك الناشئ تصميم جيد ليجذب المستخدمين !</h2>
        </div>
        <div className="services-container">
          {["تصميم شعارات", "تصميم إعلانات", "تصميم مواقع"].map((service, i) => (
            <div key={i} className="service-card-teal">
              <span className="card-number">0{i+1}</span><hr />
              <h3>{service}</h3>
              <p>الوصف هنا بطريقة عصرية وجذابة تجذب العملاء وتريحهم...</p>
              <button className="btn-order">اطلب تصميمك الآن !</button>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="about-text">
            <span className="subtitle">- لماذا نحن؟</span>
            <h2>نقدم حلولاً مبتكرة و موثوقة لتلبية احتياجات عملك بكفاءة و جودة عالية !</h2>
            <p>شركتنا تبرز كوجهة مثالية لاحتياجاتك في مجالات التسويق الرقمي وإنشاء المواقع...</p>
          </div>
          <div className="about-image"><img src={whyUsImg} alt="Why us" /></div>
        </div>
      </section>

   
      <section className="reviews-section">
        <div className="reviews-header">
          <span className="subtitle">- اراء عملائنا -</span>
          <h2 className="bold-text">إبداعنا في مجالاتنا يلهم الثقة، نحن هنا لنبني مستقبلك الرقمي !</h2>
        </div>
        <div className="review-card-container">
          <div className="review-content">
            <div className="client-image-wrapper">
              <img src={clientImg} alt="Client" className="client-photo" />
            </div>
            <div className="review-text-box">
              <p className="bold-text">
                " تجربتي مع هذه الشركة كانت استثنائية بكل معنى الكلمة! خدماتهم في 
                مجالات التسويق والتصميم تفوق كل التوقعات! "
              </p>
              <h4 className="client-name">سارة محمد</h4>
            </div>
          </div>
          <div className="pagination-dots">
            <span className="dot"></span>
            <span className="dot active"></span>
            <span className="dot"></span>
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
}

export default App;