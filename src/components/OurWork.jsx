import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from 'framer-motion' // Framer motion import

const OurWork = () => {

  const workData = [
    {
        title: 'Mobile app marketing',
        description:'We turn bold ideas into powerful digital solutions that connect and engage...',
        image: assets.work_mobile_app
    },
    {
        title: 'Dashboard management',
        description:'We help you execute your plan with our expert strategy and deliver results.',
        image: assets.work_dashboard_management
    },
    {
        title: 'Fitness app promotion',
        description:'We help you create a marketing strategy that drives real-world results.',
        image: assets.work_fitness_app
    },
  ]

  return (
    <div id='our-work' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

      <Title 
        title='Our latest work' 
        desc='From strategy to execution, we craft digital solutions that move your business forward'
      />

      {/* Main Grid with Animation */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, staggerChildren: 0.2 }}
        viewport={{ once: true }}
        className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl'
      >
        {workData.map((work, index) => (
          <motion.div 
            key={index} 
            whileHover={{ y: -10 }} // Hover par card thoda upar uthega
            className='group cursor-pointer'
          >
            {/* Image Container with Zoom Effect */}
            <div className='overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 shadow-lg'>
                <img 
                    src={work.image} 
                    className='w-full h-auto group-hover:scale-110 transition-transform duration-700 ease-in-out' 
                    alt={work.title} 
                />
            </div>

            <div className='mt-5 px-1'>
                <h3 className='text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors'>
                    {work.title}
                </h3>
                <p className='text-sm mt-2 text-gray-500 dark:text-gray-400 leading-relaxed'>
                    {work.description}
                </p>
                
                {/* Optional: Read More Link */}
                <div className='mt-4 flex items-center gap-2 text-blue-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    View Case Study <span>→</span>
                </div>
            </div>
          </motion.div>  
        ))}
      </motion.div>
      
    </div>
  )
}

export default OurWork