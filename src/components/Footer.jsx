import React from 'react'
import assets from '../assets/assets'

const Footer = ({ theme }) => {
  return (
    <div className='bg-slate-50 dark:bg-gray-900 pt-16 pb-12 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 border-t border-gray-200 dark:border-gray-800'>
      
      {/* Upper Section: Grid Layout */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24'>
        
        {/* Left Side: Logo, Desc, and Links */}
        <div className='space-y-6 text-sm text-gray-700 dark:text-gray-400'>
          <img 
            src={theme === 'dark' ? assets.logo_dark : assets.logo} 
            className='w-32 sm:w-44' 
            alt="Logo" 
          />
          <p className='max-w-md leading-relaxed'>
            From strategy to execution, we craft digital solutions that move your business forward.
          </p>
          
          <ul className='flex flex-wrap gap-6 mt-4'>
            <li><a className='hover:text-blue-600 transition-colors' href='#hero'>Home</a></li>
            <li><a className='hover:text-blue-600 transition-colors' href='#services'>Services</a></li>
            <li><a className='hover:text-blue-600 transition-colors' href='#our-work'>Our work</a></li>
            <li><a className='hover:text-blue-600 transition-colors' href='#contact-us'>Contact</a></li>
          </ul>
        </div>

        {/* Right Side: Newsletter Section */}
        <div className='text-gray-600 dark:text-gray-400'>
          <h3 className='font-semibold text-lg text-gray-900 dark:text-white'>Subscribe to our newsletter</h3>
          <p className='text-sm mt-2 mb-6'>
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>

          <div className='flex flex-col sm:flex-row gap-3'>
            <input 
              type="email" 
              placeholder='Enter your email' 
              className='flex-1 p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:border-blue-600 transition-all' 
              required
            />
            <button className='bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-8 py-3 text-sm transition-all shadow-md active:scale-95'>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright & Social Icons */}
      <div className='mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6'>
        
        <p className='text-xs text-gray-500'>
          © 2026 Your Agency.ai All rights reserved.
        </p>

        {/* Social Icons - Clean and Centered */}
        <div className='flex items-center gap-5'>
          <img src={assets.facebook_icon} alt="FB" className='w-5 cursor-pointer hover:-translate-y-1 transition-all opacity-80 hover:opacity-100' />
          <img src={assets.twitter_icon} alt="TW" className='w-5 cursor-pointer hover:-translate-y-1 transition-all opacity-80 hover:opacity-100' />
          <img src={assets.instagram_icon} alt="IG" className='w-5 cursor-pointer hover:-translate-y-1 transition-all opacity-80 hover:opacity-100' />
          <img src={assets.linkedin_icon} alt="IN" className='w-5 cursor-pointer hover:-translate-y-1 transition-all opacity-80 hover:opacity-100' />
        </div>

      </div>

    </div>
  )
}

export default Footer