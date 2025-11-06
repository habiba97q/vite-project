import React from 'react'
import Button from './Button'
import Strategy from './Strategy'
import img1 from '../assets/pointer 1.png'
import img2 from '../assets/pointer 1 (1).png'
import img3 from '../assets/pointer 1 (2).png'
import img4 from '../assets/pointer 1 (3).png'

const HowWork = () => {
  return (
    <div className=" container mx-auto py-32">
       <div className='grid  grid-cols-7 gap-10'>  
        <div  className='col-span-3 flex flex-col justify-center'>
            <h2 className='text-5xl font-semibold mb-5'>
                How we work
            </h2>
            <p className='text-[#656672]'>Lorem ipsum dolor sit amet, consectetur<br /> adipiscing elit, sed do eiusmod tempor.</p>
          

             <Button className=" !text-[#2405f2] text-black border-none !px-0  text-left">Get in touch With Us  ⟶</Button>



        </div>

        <div className='grid  grid-cols-2 col-span-4 gap-y-12 gap-x-6 '>

            <Strategy imge={img1} title="Strategy" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam ."></Strategy>
            <Strategy imge={img2} title="Wireframing" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam ."></Strategy>
            <Strategy imge={img3} title="Design" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam ."></Strategy>
            <Strategy imge={img4} title="Development" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam . "></Strategy>
        </div>
</div> 

    </div>
  )
}

export default HowWork