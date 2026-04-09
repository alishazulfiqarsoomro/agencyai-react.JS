import React from 'react'
import assets from '../assets/assets'
import { motion } from "framer-motion" 

const Hero = () => {
  return (
    <div id='hero' className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white'>

      {/* 1. Profile Group Animation */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full'>
        <img className='w-20' src={assets.group_profile} alt="" />
        <p className='text-xs font-medium text-gray-500 dark:text-gray-300'>Trusted by 10K+ people</p>
      </motion.div>

      {/* 2. Main Heading Animation */}
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className='text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl' >
        Turning imagination into <span className='bg-gradient-to-r from-[#4d8cea] to-[#64b5f6] bg-clip-text text-transparent'>digital</span> impact.
      </motion.h1>

      {/* 3. Paragraph Animation */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className='text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-[80%] sm:max-w-lg pb-3'
      >
        Creating meaningful connections and turning big ideas into interactive digital experiences.
      </motion.p>

      {/* 4. Hero Image Animation */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className='relative'>
        <img src={assets.hero_img} alt="" className='w-full max-w-6xl rounded-2xl' />
        
        {/* Decorative Background Image */}
        <img 
          src={assets.bgImage1} 
          alt=""  
          className='absolute -top-40 -right-40 sm:top-20 sm:-right-40 -z-1 dark:hidden opacity-50'
        />
      </motion.div>

    </div>
  )
}

export default Hero