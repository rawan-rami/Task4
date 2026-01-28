import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Consultation from './Consultation.jsx' 
import Products1 from './Products1.jsx'
import Products2 from './Products2.jsx'
import Products3 from './Products3.jsx'
import Products4 from './Products4.jsx'
import Products5 from './Products5.jsx'
import AboutUs from './AboutUs';
import ContactUs from './ContactUs';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/products1" element={<Products1 />} />
        <Route path="/products2" element={<Products2 />} />
        <Route path="/products3" element={<Products3 />} />
        <Route path="/products4" element={<Products4 />} />
        <Route path="/products5" element={<Products5 />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)