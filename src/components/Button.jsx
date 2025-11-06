import React from 'react'

const Button = ({ children, className }) => {
  return (
    <button
      className={`py-4 px-12 border font-medium border-white rounded-full ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
