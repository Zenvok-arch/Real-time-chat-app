import React from 'react'

const ChatInterface = ({messages , handelClick , handelchange , bottomRef , handleEnter , value}) => {
  return (
    
        <div className="chat-window h-screen bg-gray-900 w-4/5 relative">
          <div className='overflow-y-auto h-[90vh]'>
            <div className='p-4 '>
              {messages.map((msg) => (
                <div key={msg.id} className='mb-2 '>
                  <div className="flex flex-col items-start">
                    <span className='text inline p-2 bg-gray-300 rounded-md '>{msg.text}</span>
                    <span className='text-[12px] text-gray-400'>{msg.userid}</span></div>
                  <div ref={bottomRef}></div>
                </div>
              ))}
            </div>
          </div>


          <div className='flex absolute left-0 right-0 gap-3.5 max-w-3xl bottom-8  mx-auto'>
            <input onChange={handelchange} onKeyDown={handleEnter} value={value} className='grow text-white border-white border ' type="text" />
            <button onClick={handelClick} className='bg-gray-700 text-white text-2xl px-4 py-2 font-bold rounded-md'>Send</button>
          </div>
        </div>
  )
}

export default ChatInterface