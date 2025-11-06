import React from 'react'
import bannerImg from "../assets/banner.png"
import Button from './Button'

const Banner = () => {
  return (
    <>
    <div className='bg-[#1C1E53]'>
    <div className="container py-32">
        <div className='grid gap-20 grid-cols-2'>
            <div>
               <h1 className='text-[54px] text-white font-bold mb-6'>Building stellar websites for early startups</h1> 
               <p className='text-white'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt</p>
           <Button className="mt-12 bg-[#fcd980] text-black">View our work</Button>
           <Button className="mt-12 bg-transparent text-black border-none text-white">View Pricing  ⟶</Button>

            </div>
            <div className='' >
                <img src={bannerImg} alt=""  className='w-full'/>
            </div>
        </div>
    </div>
    </div>
    
    </>
  )
}

export default Banner