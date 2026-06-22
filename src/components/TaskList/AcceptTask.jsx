import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AcceptTask = ({ data }) => {

  const [userData, setuserData] = useContext(AuthContext)
  
  //complete task
    const taskCompleted = () => {
  
      data.active = false
      data.completed = true
  
      setuserData({ ...userData })
  
      localStorage.setItem(
        'employees',
        JSON.stringify(userData.employees)
      )
    }
  // failed task
    const taskFailed = () => {
  
      data.active = false
      data.failed = true
  
      setuserData({ ...userData })
  
      localStorage.setItem(
        'employees',
        JSON.stringify(userData.employees)
      )
    }



  return (
    <div className='flex flex-col flex-shrink-0 h-full w-[300px] p-5 bg-[#8B5CF6] rounded-xl hover:scale-105 transition-all duration-300'>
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

      <div className='flex justify-between mt-auto pt-4'>
        <button onClick={taskCompleted} className='bg-green-500 px-2 py-1 text-sm rounded cursor-pointer'>
          Mark as Completed
        </button>

        <button onClick={taskFailed} className='bg-red-500 px-2 py-1 text-sm rounded cursor-pointer'>
          Mark as Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask