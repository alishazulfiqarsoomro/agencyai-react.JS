import React, { useEffect } from 'react' 
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {

    useEffect(() => {
     const preferDarkMode = window.matchMedia('(prefers-color-scheme:dark)').matches;
     setTheme(theme || (preferDarkMode ? 'dark' : 'light'))
    }, [])

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    if (theme) {
      localStorage.setItem('theme', theme);
    }
  }, [theme]);

  return (
    <button className="focus:outline-none bg-transparent border-none p-0 flex items-center justify-center">
      {theme === 'dark' ? (
        <img 
          onClick={() => setTheme('light')} 
          src={assets.sun_icon} 
          className='w-9 h-9 p-1.5 border border-gray-500 rounded-full cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-all' 
          alt="Sun Icon" />
      ) : (
        <img 
          onClick={() => setTheme('dark')} 
          src={assets.moon_icon} 
          className='w-9 h-9 p-1.5 border border-gray-500 rounded-full cursor-pointer hover:bg-gray-100 transition-all' 
          alt="Moon Icon"/>
      )}
    </button>
  )
}

export default ThemeToggleBtn