import React, { useState } from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AddEmployee from '../others/AddEmployee'
import AllTask from '../others/AllTask'

const AdminDashboard = ({ changeUser }) => {

    const [activeSection, setActiveSection] = useState('task')

    return (
        <div className='h-screen w-full flex bg-[#111111]'>

            {/* Sidebar */}
            <div className='w-[250px] bg-[#1C1C1C] p-5 border-r border-zinc-800'>

                <h2 className='text-2xl font-bold text-cyan-400 mb-10'>
                    Admin Panel
                </h2>

                <div className='flex flex-col gap-4'>

                    <button
                        onClick={() => setActiveSection('task')}
                        className={`p-3 rounded text-left transition-all ${
                            activeSection === 'task'
                                ? 'bg-emerald-500'
                                : 'bg-zinc-800 hover:bg-zinc-700'
                        }`}
                    >
                        📋 Create Task
                    </button>

                    <button
                        onClick={() => setActiveSection('employee')}
                        className={`p-3 rounded text-left transition-all ${
                            activeSection === 'employee'
                                ? 'bg-cyan-500'
                                : 'bg-zinc-800 hover:bg-zinc-700'
                        }`}
                    >
                        👤 Add Employee
                    </button>

                    <button
                        onClick={() => setActiveSection('employees')}
                        className={`p-3 rounded text-left transition-all ${
                            activeSection === 'employees'
                                ? 'bg-violet-500'
                                : 'bg-zinc-800 hover:bg-zinc-700'
                        }`}
                    >
                        📊 Employee List
                    </button>

                </div>

            </div>

            {/* Main Content */}
            <div className='flex-1 p-10 overflow-auto'>

                <Header changeUser={changeUser} />

                {activeSection === 'task' && <CreateTask />}

                {activeSection === 'employee' && <AddEmployee />}

                {activeSection === 'employees' && <AllTask />}

            </div>

        </div>
    )
}

export default AdminDashboard