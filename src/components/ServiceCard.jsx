import React, { useState } from 'react'

const ServiceCard = ({ service, index }) => {

    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [visible, setVisible] = useState(false);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Card ke andar mouse ki exact position calculate karna
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    }

  return (
    <div 
        onMouseMove={handleMouseMove} 
        onMouseEnter={() => setVisible(true)} 
        onMouseLeave={() => setVisible(false)}
        className='relative overflow-hidden w-full max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl group'
    >

        {/* Glow Effect - Fixed Logic */}
        <div 
            className={`pointer-events-none absolute blur-[100px] rounded-full bg-gradient-to-r from-blue-500/50 via-indigo-500/50 to-purple-500/50 w-64 h-64 z-0 transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0'}`} 
            style={{
                top: `${position.y - 128}px`, // FIX: 'px' add kiya
                left: `${position.x - 128}px`, // FIX: 'px' add kiya
                transform: 'translate3d(0,0,0)' // GPU acceleration ke liye
            }}
        />

        {/* Content Section - Added group-hover for better transition */}
        <div className='flex items-center gap-6 p-8 transition-all relative z-10 bg-transparent'>
            
            <div className='bg-blue-50 dark:bg-gray-800 rounded-2xl p-4 w-20 h-20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300'>
                <img src={service.icon} alt={service.title} className='w-12 h-12 object-contain'/>
            </div>

            <div className='flex-1'>
                <h3 className='font-bold text-xl text-gray-800 dark:text-white'>{service.title}</h3>
                <p className='text-sm mt-2 text-gray-600 dark:text-gray-400 leading-relaxed'>
                    {service.description}
                </p>
            </div>

        </div>
      
    </div>
  )
}

export default ServiceCard