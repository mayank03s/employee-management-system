import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const [userData, setuserData] = useContext(AuthContext)
    
  return (
    <div className='bg-[#1C1C1C] p-5 rounded mt-5'>
        <div className='bg-rose-500 mb-2 py-2 px-4 rounded grid grid-cols-5'>
            <h2 className=' text-lg font-medium'>Employee Name</h2>
            <h3 className=' text-lg font-medium text-center'>New Task </h3>
            <h4 className=' text-lg font-medium text-center'>Active Task</h4>
            <h4 className=' text-lg font-medium text-center'>Completed Task</h4>
            <h4 className=' text-lg font-medium text-center'>Failed Task</h4>
        </div>
        
        <div className='h-[80%] overflow-auto'>
            {userData.employees.map((elem, index) => {
            return <div key={index} className='border-2 border-emerald-400 mb-2 py-2 px-4 grid grid-cols-5 rounded'>
                        <h2 className='text-lg font-medium'>{elem.firstName}</h2>
                        <h3 className='text-lg font-medium text-center text-sky-400'> {elem.tasks.filter(task => task.newTask).length} </h3>
                        <h4 className='text-lg font-medium text-center text-amber-400'>{elem.tasks.filter(task => task.active).length}</h4>
                        <h4 className='text-lg font-medium text-center text-emerald-400'>{elem.tasks.filter(task => task.completed).length}</h4>
                        <h4 className='text-lg font-medium text-center text-rose-400'>{elem.tasks.filter(task => task.failed).length}</h4>
                    </div>
        })}
        </div>
        
        
    </div>
  )
}

export default AllTask