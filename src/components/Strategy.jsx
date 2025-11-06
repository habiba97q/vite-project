import React from 'react'

const Strategy = ({ imge, title, pera }) => {
  return (
    <div className=' '>
        
        <img src={imge} alt="" />
        <h3 className='text-3xl font-semibold my-4'> {title}</h3>
        <p className='text-[#656672]'> {pera}</p>
    </div>
  )
}

export default Strategy