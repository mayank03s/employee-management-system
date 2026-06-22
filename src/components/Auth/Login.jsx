import React from 'react'
import { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)

        setemail('')
        setpassword('')
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-amber-600 p-20 rounded-xl'>
            <form 
                onSubmit={(e) => {
                    submitHandler(e)
                }}
                className='flex flex-col items-center justify-center w-80'>

                <input
                value={email}
                onChange={(e) => {
                    setemail(e.target.value)
                }}
                 required 
                 className='w-full outline-none bg-transparent border-2 border-amber-300 rounded-full py-3 px-2 text-xl placeholder:text-gray-400' type="email" placeholder='Enter your email' 
                 />

                <input 
                value={password}
                onChange={(e)=>{
                    setpassword(e.target.value)
                }}
                required className='w-full outline-none bg-transparent border-2 border-amber-300 rounded-full py-3 px-2 text-xl mt-10 placeholder:text-grey-400' type="password" placeholder='Enter your password' 
                />
                <button className='w-full outline-none bg-amber-300 rounded-full py-2 text-xl mt-10 cursor-pointer'>Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login