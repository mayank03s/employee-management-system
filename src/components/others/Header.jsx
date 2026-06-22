import React, { useState } from 'react'

const Header = ({ changeUser, data }) => {

  // const [username, setUsername] = useState('')

  // if(!data) {
  //   setUsername('Admin')
  // }else {
  //   setUsername(data.firstName)
  // }

  const logOutUser = () => {
    localStorage.setItem('loggedInUser','')
    changeUser('')
    // window.location.reload()

  }

  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-medium text-cyan-200'>Hello👋 <br /> <span className='text-4xl font-bold text-cyan-400'>{data? data.firstName : 'Admin'} 😊</span>  </h1>
        <button onClick={logOutUser} className='bg-red-600 hover:bg-red-700 transition-all cursor-pointer text-lg font-medium px-5 py-2 rounded-sm'>Log Out</button>
    </div>
  )
}

export default Header