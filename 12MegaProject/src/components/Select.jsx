import React, {useId}from 'react'

function Select({
    options,
    label,
    className,
    ...props
},ref) {
    const id=useId()
  return (
    <div className='w-full'>
        {label && <label className='inline-block mb-1 pl-1' htmlFor={id}></label>}
        <select ref={ref} id={id} {...props} className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}>
            {options?.map((option)=>(
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
        </select>
    </div>
  )
}

export default React.forwardRef( Select)

// Since we made this component separately, hence we need that react forward ref for this too. Hence we did the forward ref by method-2 on line 26 