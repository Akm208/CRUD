import React from 'react'

const TextInput = ({label,name,value,onChange,required=false}) => {
  return (
    <div className="mb-4">
    <label htmlFor={name} className="block font-semibold mb-2">
          {label}
        </label>
        <input
          name={name}
          type="text"
          id="title"
          className="border border-gray-300 p-2 rounded w-full"
          value={value}
          onChange={onChange}
          required={required}
        />
      </div>
  )
}

export default TextInput
