import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const NewTask = ({ data }) => {

  const [userData, setuserData] = useContext(AuthContext)

  const acceptTask = () => {

    data.newTask = false
    data.active = true

    setuserData({ ...userData })

    localStorage.setItem(
      'employees',
      JSON.stringify(userData.employees)
    )
  }

  return (
    <div className='flex flex-col flex-shrink-0 h-full w-[300px] p-5 bg-[#F59E0B] rounded-xl hover:scale-105 transition-all duration-300'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-white/20 text-white backdrop-blur-sm px-3 py-1 rounded text-sm'>
          {data.category}
        </h3>

        <h4 className='text-sm'>
          {data.taskDate}
        </h4>
      </div>

      <h2 className='mt-5 text-2xl font-semibold'>
        {data.taskTitle}
      </h2>

      <p className='text-sm mt-2'>
        {data.taskDescription}
      </p>

      <div className='mt-auto'>
        <button onClick={acceptTask} className='bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm text-white cursor-pointer px-2 py-1 rounded'>
          Accept Task
        </button>
      </div>
    </div>
  )
}

export default NewTask