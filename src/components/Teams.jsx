import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
import { motion } from 'framer-motion' // Framer motion import kiya

const Teams = () => {

  // Container animation (Bachon ko delay ke saath chalane ke liye)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Har card 0.1s ke gap se aayega
      }
    }
  }

  // Individual Card animation
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <div id='teams' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 pt-30 xl:px-40 text-gray-800 dark:text-white'>
      
      <Title 
        title='Meet the team' 
        desc="A passionate team of digital experts dedicated to your brand's success"
      />

      {/* Main Grid Container with Animation */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible" // Jab scroll karke yahan aayein tab chalay
        viewport={{ once: true }} // Sirf ek baar animate ho
        className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 w-full'
      >
        {teamData.map((team, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.03 }} // Hover par upar move hoga
            className='flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-lg shadow-gray-100 dark:shadow-none transition-shadow duration-300'
          >
            <img src={team.image} className='w-12 h-12 rounded-full border-2 border-blue-500/20' alt={team.name} />
            
            <div className='flex-1 max-sm:text-center'>
              <h3 className='font-bold text-sm'>{team.name}</h3>
              <p className='text-xs opacity-60'>{team.title}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

    </div>
  )
}

export default Teams