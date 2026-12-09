import React from 'react'

function Button({
    children,
    type='button',
    bgColor='bg-blue-500',
    textColor='text-white',
    className='',
    ...props
     //this props is spread to make all the properties to be available to be called later in the css styling of a tag 

     // If user passes some extra properties then also it gets applied
}) {
  return (
    <button className={`px-4 py-2 rounded-lg ${className} ${textColor} ${bgColor}`}{...props}>
        {children}
    </button>
  )
}

export default Button