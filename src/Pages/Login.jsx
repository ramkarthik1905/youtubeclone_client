import React from 'react'

const Login = () => {
  return (
        <div className="login-card-container h-screen flex flex-col justify-center items-center ">
            <div className="login-card bg-gray-100 opacity-50 h-200 w-150 text-center rounded-4xl shadow-2xl">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ8dMUN-33agcSX_sI9qWZWfb7-ZPiqGbLSg&s" className="10h" alt=""></img>
                <h1 className="login-card-title text-gray-600 font-extrabold font-serif text-left p-3 text-5xl ">Login :</h1>
                <h2 className='pt-3 text-3xl'>UserName:</h2>
                <input className='border-b-4 rounded-b-2xl text-xl mt-5 '></input>
                <h2 className='pt-3 text-3xl'>Password:</h2>
                <input className='border-b-4 rounded-b-2xl text-xl mt-5 '></input>
                <h1><button className='mt-4 w-25 bg-gray-600 p-3 rounded-3xl font-bold cursor-pointer'>Login</button></h1>
                <p className='text-center mt-5 '>New_User ? <a href='/signup'>sign up</a></p>
            </div>
        </div>
  )
}

export default Login