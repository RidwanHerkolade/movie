import React from 'react'
import Search from '../Search/Search'

const Hero = () => {
  return (
    <div className='flex justify-center items-center flex-col w-full h-full'>
        <div className='flex justify-center items-center w-full'><img src='logo.png' alt='logo_img' className='w-[6rem] object-contain'/></div>
        <div className='flex justify-center items-center w-full h-[17rem]'><img src='hero-img.png' alt='hero_img' className='justify-center items-center object-cover h-full'/></div>
        <div className=''>
            <h1 className=' text-1xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center'>Find <span className='text-[#AB8BFF]'>Movies</span> You’ll Love <br></br> Without the Hassle</h1>
        </div>
        <Search/>
    </div>
  )
}
export default Hero