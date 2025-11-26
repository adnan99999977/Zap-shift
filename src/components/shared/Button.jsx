import React from 'react'

const Button = ({value,className}) => {
  return (
    <div>
     <button className={`${className} bg-primary font-semibold rounded-lg hover:outline-2 outline-primary hover:bg-white transition-all duration-300 cursor-pointer items-center`} >{value}</button>
    </div>
  )
}

export default Button