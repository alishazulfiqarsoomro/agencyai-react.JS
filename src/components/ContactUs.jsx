import React, { useState } from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast';

const ContactUs = () => {

    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        
        const formData = new FormData(event.target);

        // FIX 1: "access_key" likhna zaroori hai
        formData.append("access_key", "76ba8f12-3976-443d-bf4f-bac7da590b42");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                toast.success('Thank you for your submission!');
                setResult(""); // FIX 2: Text clear karein
                event.target.reset();
            } else {
                toast.error(data.message);
                setResult("");
            }
            
        } catch (error) {
            toast.error("Network Error. Please try again.");
            setResult("");
        }
    }

  return (
    <div id='contact-us' className='flex flex-col items-center gap-10 px-4 sm:px-12 lg:px-24 xl:px-40 pt-20 text-gray-700 dark:text-white'>
        
        <Title title='Reach out to us' desc="From strategy to execution, we craft digital solutions that move your business forward"/>

        <form onSubmit={onSubmit} className='grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl'>
            
            <div className='flex flex-col gap-2'>
                <p className='text-sm font-medium'>Your name</p>
                <div className='flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-transparent overflow-hidden focus-within:border-primary'>
                    <img src={assets.person_icon} alt="" className='w-4' />
                    <input name="name" type="text" placeholder='Enter your name' className='w-full p-3 text-sm outline-none bg-transparent' required/>
                </div>
            </div>

            <div className='flex flex-col gap-2'>
                <p className='text-sm font-medium'>Email id</p>
                <div className='flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-transparent overflow-hidden focus-within:border-primary'>
                    <img src={assets.email_icon} alt="" className='w-4' />
                    <input name="email" type="email" placeholder='Enter your email' className='w-full p-3 text-sm outline-none bg-transparent' required/>
                </div>
            </div>

            <div className='sm:col-span-2 flex flex-col gap-2'>
                <p className='text-sm font-medium'>Message</p>
                <textarea name="message" rows={5} placeholder='Enter your message' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-transparent focus-within:border-primary' required />
            </div>

            <div className='sm:col-span-2 flex justify-center mt-4 flex-col items-center gap-4'>
                <button type='submit' className='w-max flex items-center gap-2 bg-blue-600 text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all shadow-lg'>
                    Submit <img src={assets.arrow_icon} alt="" className='w-3' />
                </button>
                
                {/* Result Message status */}
                <p className='text-gray-500 dark:text-gray-400 text-sm h-5'>{result}</p>
            </div>

        </form>      
    </div>
  )
}

export default ContactUs