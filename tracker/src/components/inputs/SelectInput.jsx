import React from 'react'

const SelectInput = ({label,name,value,onChange,options}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block font-semibold mb-2">
        {label}
      </label>
      <select
        name={name}
        id={name}
        className="border border-gray-300 p-2 rounded w-full"
        value={value}
        onChange={onChange}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SelectInput
