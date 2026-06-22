// import React from 'react'
import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {
    const [userData, setuserData] = useContext(AuthContext)

    const [taskTitle, settaskTitle] = useState('')
    const [taskDescription, settaskDescription] = useState('')
    const [taskDate, settaskDate] = useState('')
    const [taskCategory, settaskCategory] = useState('')
    const [assignTo, setAssignTo] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()
        const task = {taskTitle, taskDescription, taskDate, category:taskCategory, assignTo, active:false, newTask:true, completed:false, failed:false}
        
        const data = userData.employees
        // console.log(data)
        

        data.forEach((elem) => {
            
            if(assignTo == elem.firstName) {
                console.log("MATCH FOUND")
                elem.tasks.push(task)
                elem.taskCount.newTask += 1
                
            }
        })
        setuserData({...userData})

        localStorage.setItem("employees", JSON.stringify(userData.employees))
        
        
        settaskTitle('')
        settaskDate('')
        settaskDescription('')
        settaskCategory('')
        setAssignTo('')
        
    }
  return (
    <div className='p-5 bg-[#1C1C1C] mt-7 rounded'>
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
            className='flex w-full flex-wrap items-start justify-between'>
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input 
                        value={taskTitle}
                        onChange={(e) => {
                            settaskTitle(e.target.value)
                        }}
                        className="bg-transparent font-bold text-sm py-1 px-2 w-4/5 rounded outline-none border-[1px] border-gray-400 mb-4"
                         type="text" placeholder='Make a UI Design'
                         />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input 
                        value={taskDate}
                        onChange={(e) => {
                            settaskDate(e.target.value)
                        }}
                        className="bg-transparent font-bold text-sm py-1 px-2 w-4/5 rounded outline-none border-[1px] border-gray-400 mb-4"
                         type="date" 
                         />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
                        <input 
                        value={assignTo}
                        onChange={(e) => {
                            setAssignTo(e.target.value)
                        }}
                        className="bg-transparent font-bold text-sm py-1 px-2 w-4/5 rounded outline-none border-[1px] border-gray-400 mb-4"
                         type="text" placeholder='Employee Name'
                         />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5 '>Category</h3>
                        <input 
                        value={taskCategory}
                        onChange={(e) => {
                            settaskCategory(e.target.value)
                        }}
                        className="bg-transparent font-bold text-sm py-1 px-2 w-4/5 rounded outline-none border-[1px] border-gray-400 mb-4" 
                        type="text" placeholder='design, dev, etc.' 
                        />
                    </div>
                </div>
                
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea 
                    value={taskDescription}
                        onChange={(e) => {
                            settaskDescription(e.target.value)
                        }}
                    className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"
                    name="" id="" cols="30" rows="10">
                    </textarea>
                    <button className='bg-emerald-500 hover:bg-emerald-600 py-3 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
                </div>
                
            </form>
        </div>
  )
}

export default CreateTask