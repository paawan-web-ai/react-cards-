import React from 'react'

const Card = ({ name, role, description, image }) => {
  return (
    <div
      className='bg-white flex flex-col items-center p-6 w-72 h-100 gap-7 rounded-2xl
                 shadow-md
                 transition-all duration-300
                 hover:shadow-2xl hover:-translate-y-2 hover:bg-blue-50 cursor-pointer'
    >
      <img
        className='w-24 h-24 object-cover rounded-full 
                   border-4 border-blue-200
                   transition-transform duration-300
                   hover:scale-110'
        src={image}
        alt={name}
      />

      <div className='text-center space-y-6'>
        <h3 className='text-3xl text-blue-600 font-bold'>
          {name}
        </h3>

        <h4 className='border py-1 px-3 font-semibold rounded-lg 
                       bg-gray-100 hover:bg-blue-100 transition'>
          {role}
        </h4>

        <p className='text-gray-600 text-sm'>
          {description}
        </p>
      </div>
    </div>
  )
}

export default Card
