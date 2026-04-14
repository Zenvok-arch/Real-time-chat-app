import React from 'react'

const Login = ({handelJoin}) => {
  return (
    <main className='h-screen w-full bg-gray-950 flex gap-4 p-2 items-center justify-center'>
        <form className='flex flex-col gap-4'
          onSubmit={handelJoin}>

          <input type="text"
            
            placeholder='Enter Your Username'
            className='p-2 rounded-lg bg-gray-800 text-white'
            name='username'
          />
          <button
            className='p-2 rounded-lg bg-amber-50 text-gray-950 font-bold'

          >
            Join
          </button>
        </form>
      </main>
  )
}

export default Login