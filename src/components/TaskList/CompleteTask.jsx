import React from 'react'

const CompleteTask = ({data}) => {
    
  return (
    <div className='flex flex-col flex-shrink-0 h-full w-[300px] p-5 bg-emerald-600 rounded-xl hover:scale-105 transition-all duration-300'> 
            <div className='flex justify-between items-center'>
                <h3 className='bg-white/20 text-white backdrop-blur-sm px-3 py-1 rounded text-sm'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'> {data.taskDescription}</p>
            <div className='mt-auto'>
                <span className="bg-emerald-800 text-emerald-100 px-3 py-2 rounded-md text-sm">
                  ✓ Completed
                </span>
            </div>
        </div>
  )
}

export default CompleteTask