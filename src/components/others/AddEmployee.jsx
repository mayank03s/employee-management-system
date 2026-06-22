import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AddEmployee = () => {
    const [userData, setuserData] = useContext(AuthContext)

    const [firstName, setFirstName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        const newEmployee = {
            id: Date.now(),
            firstName,
            email,
            password,

             taskCount: {
                active: 0,
                newTask: 0,
                completed: 0,
                failed: 0
            },

            tasks: []
        }

        const updatedEmployees = [
            ...userData.employees,
            newEmployee
        ]

        setuserData({
            ...userData,
            employees: updatedEmployees
        })

        localStorage.setItem(
            'employees',
            JSON.stringify(updatedEmployees)
        )

        setFirstName('')
        setEmail('')
        setPassword('')

        alert('Employee Added Successfully!')
    }

    return (
        <div className='p-5 bg-[#1C1C1C] mt-7 rounded'>
            <h2 className='text-2xl font-semibold mb-5'>
                Add Employee
            </h2>

            <form
                onSubmit={submitHandler}
                className='flex flex-col gap-4'
            >
                <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className='bg-transparent border border-gray-500 rounded px-3 py-2 outline-none'
                    type='text'
                    placeholder='Employee Name'
                    required
                />

                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className='bg-transparent border border-gray-500 rounded px-3 py-2 outline-none'
                    type='email'
                    placeholder='Email'
                    required
                />

                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className='bg-transparent border border-gray-500 rounded px-3 py-2 outline-none'
                    type='password'
                    placeholder='Password'
                    required
                />

                <button
                    className='bg-emerald-500 hover:bg-emerald-600 py-3 rounded font-medium'
                >
                    Add Employee
                </button>
            </form>
        </div>
    )
}

export default AddEmployee