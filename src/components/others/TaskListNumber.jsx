import React from 'react'

const TaskListNumber = ({data}) => {

    if (!data) {
     return <div>Loading...</div>
    }

  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
        <div className='rounded-xl w-[45%] px-10 py-5 bg-amber-300 text-black'> 
            <h2 className='text-5xl font-semibold'> {data?.tasks?.filter(task => task.newTask).length || 0}</h2>
            <h3 className='text-xl font-bold'>New Task</h3>
        </div>

        <div className='rounded-xl w-[45%] px-10 py-5 bg-blue-600'> 
            <h2 className='text-5xl font-semibold'>{data.tasks.filter(task => task.completed).length || 0}</h2>
            <h3 className='text-xl font-medium'>Completed Task</h3>
        </div>

        <div className='rounded-xl w-[45%] px-10 py-5 bg-green-400 text-black!'> 
            <h2 className='text-5xl font-semibold'>{data.tasks.filter(task => task.active).length || 0}</h2>
            <h3 className='text-xl font-bold'>Accepted Task</h3>
        </div>

        <div className='rounded-xl w-[45%] px-10 py-5 bg-red-400'> 
            <h2 className='text-5xl font-semibold'>{data.tasks.filter(task => task.failed).length || 0}</h2>
            <h3 className='text-xl font-medium'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumber