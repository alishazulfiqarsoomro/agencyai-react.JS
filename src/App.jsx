import React, { useRef, useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ContactUs from './components/ContactUs'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {

  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  // Theme State
  const [theme, setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light')

  // 1. Theme Toggle Logic
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // 2. Custom Cursor Movement Logic
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      // Dot moves instantly
      if (dotRef.current) {
        dotRef.current.style.left = `${clientX}px`;
        dotRef.current.style.top = `${clientY}px`;
      }

      // Outline moves with smooth animation (lag effect)
      if (outlineRef.current) {
        outlineRef.current.animate({
          left: `${clientX}px`,
          top: `${clientY}px`
        }, { duration: 500, fill: "forwards" });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className='bg-white dark:bg-black relative transition-colors duration-300 overflow-hidden'>
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
      <Teams />
      <ContactUs />
      <Footer theme={theme} />

      {/* Custom Cursor Ring */}
      <div 
        ref={outlineRef} 
        className='fixed top-0 left-0 h-10 w-10 rounded-full border border-blue-600
         pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2' style={{transition:'transform 0.1s ease-'}}
      ></div>

      {/* Custom Cursor Dot */}
      <div 
        ref={dotRef} 
        className='fixed top-0 left-0 h-2 w-2 rounded-full bg-blue-600
       pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2'></div>

    </div>
  )
}

export default App