import React from 'react'
import Strategy from './Strategy'
import icon from "../assets/Icon.png"
import icon1 from "../assets/Icon (1).png"
import icon2 from "../assets/Icon (2).png"
import icon3 from "../assets/Icon (3).png"
import icon4 from "../assets/Icon (4).png"
import icon5 from "../assets/Icon (5).png"



const Features = () => {
    return (
        <div className=' bg-[#f4f6fc] py-32'>

            <div className='container' >

                <div className=' text-center '>

                    <h4 className='mb-3'>Features </h4>
                    <p className='font-medium text-5xl'>Design that solves <br />
                        problems, one product at <br />
                        a time</p>
                </div>

                <div className='grid grid-cols-3 grid-rows-2  gap-8 mt-12'>

                   <div className='bg-white p-12' > <Strategy  imge={icon} title="Uses Client First" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. "></Strategy>  </div>
                   <div className='bg-white p-12' > <Strategy imge={icon1} title="Two Free Revision Round" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. "></Strategy> </div>
                   <div className='bg-white p-12' > <Strategy imge={icon2} title="Template Customization" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. "></Strategy> </div>
                    <div className='bg-white p-12' ><Strategy imge={icon3} title="24/7 Support" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. "></Strategy> </div>
                    <div className='bg-white p-12' ><Strategy imge={icon4} title="Quick Delivery" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. "></Strategy> </div>
                    <div className='bg-white p-12' ><Strategy imge={icon5} title="Hands-on approach" pera="Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed faucib turpis eu gravida mi. Pellentesque et velit aliquam sed mi. "></Strategy> </div>

                </div>
            </div>


       </div>
    )
}

export default Features