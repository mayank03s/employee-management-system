import React from 'react'
import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import Task_List from '../TaskList/Task_List'


const EmployeeDashboard = (props) => {
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        {/* <h1>{data.id}</h1> */}
        <Header changeUser={props.changeUser} data={props.data} />
        <TaskListNumber data={props.data}/>
        <Task_List data={props.data}/>
    </div>
  )
}

export default EmployeeDashboard