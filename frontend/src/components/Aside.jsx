

const Aside = ({rooms , setActiveRoom , activeRoom}) => {


  return (
     <aside className=' w-1/5 h-screen text-white'>
    <h1 className='text-3xl text-center font-bold my-4'>Rooms</h1>
    <div className='border border-gray-700'></div>
  {rooms?.map((r)=>(
      <div key={r.id} onClick={()=>setActiveRoom(r.id)} className={activeRoom=== r.id ? 'group-list flex flex-col gap-2 cursor-pointer bg-gray-700' : "group-list flex flex-col gap-2 cursor-pointer"}>
        <div className='text-center text-2xl py-3 font-semibold'>
            {r.name}
        </div>
        <div className='border border-gray-700'></div>

    </div>
  ))}
     </aside>
  )
}

export default Aside