import React from 'react'

const TextAreaInput = ({name,label,value,onChange,required=false}) => {
  return (
    <div className="mb-4">
    <label htmlFor={name} className="block font-semibold mb-2">
          {label}
        </label>
        <textarea
          name={name}
          id="description"
          type='text'
          className="border border-gray-300 p-2 rounded w-full"
          value={value}
          onChange={onChange}
          required={required}
        ></textarea>
        
      </div>
  )
}

export default TextAreaInput
