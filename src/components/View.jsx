import React from 'react'
import ViewBtn from './ViewBtn'
import Card from '../assets/Card.png'
import Rectangle from '../assets/Rectangle.png'
import Card1 from '../assets/Card (1).png'

const View = () => {
    return (
        <>
            <div className='container mx-auto'>

                <div className='flex justify-between'>
                    <h2 className=' font-medium text-4xl' >View our projects</h2> 
                    <ViewBtn></ViewBtn>
                </div>

             <div className='grid grid-cols-3 grid-rows-2 gap-9 mt-16'> 

               
            <div className='col-span-2 row-span-2 relative group w-full h-full overflow-hidden'>
  <img className='w-full h-full object-cover' src={Card} alt="" />

  <div className="absolute inset-0 bg-[#26295d]/70 text-white flex flex-col justify-center items-center 
                  transform -translate-x-full group-hover:translate-x-0 
                  transition-all duration-500 ease-in-out w-1/2">
    <h3 className="text-lg font-semibold">Workhub office Webflow</h3>
    <p className="text-sm mt-1">Webflow Design</p>
    <a href="#" className="text-yellow-400 text-sm mt-2">View project →</a>
  </div>
</div>


                <div className='flex relative group w-full h-full overflow-hidden'> 
                    
                    <img  className='w-full h-full ' src= {Rectangle} alt="" />
                
                
                 <div className="absolute inset-0 bg-[#26295d]/70 text-white flex flex-col justify-center items-center 
                  transform -translate-x-full group-hover:translate-x-0 
                  transition-all duration-500 ease-in-out ">
    <h3 className="text-lg font-semibold">Workhub office Webflow</h3>
    <p className="text-sm mt-1">Webflow Design</p>
    <a href="#" className="text-yellow-400 text-sm mt-2">View project →</a>
  </div>
                 </div>
                     
                <div className='flex'>  <img className='w-full h-full '  src= {Card1} alt="" /></div>
                  
               
         </div>
            </div>





        </>
    )
}

export default View