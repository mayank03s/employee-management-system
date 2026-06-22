import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const Task_List = ({data}) => {

    if (!data?.tasks) {
        return null
    }

  return (
    <div id='task_list' className='h-[55%] overflow-x-auto w-full flex items-center justify-start gap-5 flex-nowrap py-5 mt-10'>
       {data.tasks.map((elem, index) => {
    if(elem.newTask) {
        return <NewTask key={index} data={elem}/>
    } else if(elem.active) {
        return <AcceptTask key={index} data={elem}/>
    } else if(elem.completed) {
        return <CompleteTask key={index} data={elem}/>
    } else if(elem.failed) {
        return <FailedTask key={index} data={elem}/>
    }
})}
        
        
    </div>
  )
}

export default Task_List