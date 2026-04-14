
import { useEffect, useRef, useState } from 'react'
import './App.css'
import { gql } from '@apollo/client'
import { useMutation, useSubscription, useQuery } from '@apollo/client/react'
import Login from './components/Login'
import ChatInterface from './components/ChatInterface'
import Aside from './components/Aside'

function App() {

  const [value, setValue] = useState("")
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState("")
  const [rooms, setRooms] = useState([])
  const [activeRoom, setActiveRoom] = useState("r-alpha")
  const bottomRef = useRef(null)

  const handelchange = (e) => {
    setValue(e.target.value)
  }

  const SEND_MESSAGE = gql`
mutation SendMessage($message : AddMessage!){
 sendMessage(message : $message) {
  id,
  text,
  createdAt,
  roomid,
  userid
 }
}  `

  const MESSAGE_SUBSCRIPTION = gql`
subscription Subcscriptionlistener($roomid : ID!){
 newMessage(roomid: $roomid) {
   id ,
   text ,
   createdAt,
   roomid,
    userid,
    }
}
`

  const GET_MESSAGES = gql`
 query GetMessages($roomid : ID!){
  messages(roomid : $roomid){
    id, text, createdAt , roomid ,userid
  }
 }
`
  const GET_ROOMS = gql`
  query GetRooms{
    rooms {
      id , 
      name
    }
  }`

  const { data } = useSubscription(MESSAGE_SUBSCRIPTION, {
    variables: {
      roomid: activeRoom
    }
  })

  const { data: messagesData, loading : messagesLoading} = useQuery(GET_MESSAGES, {
    variables: {
      roomid: activeRoom
    }
  })

  const {data : roomsData , loading : roomsLoading} = useQuery(GET_ROOMS)


  const [sendMessage] = useMutation(SEND_MESSAGE);


  const handelClick = () => {

    if (value.trim() === "") return;

    sendMessage({
      variables: {
        message: {
          text: value,
          userid: currentUser,
          roomid: activeRoom
        }
      }
    })
    setValue("")
  }



  const handelJoin = (e) => {
    e.preventDefault()
    setCurrentUser(e.target.username.value);
    window.history.pushState({}, "", "?username=" + e.target.username.value)
  }


  const handleEnter = (e) => {
    if (e.key == "Enter") {
      handelClick()
    }
  }
    useEffect(() => {
   setMessages([])
  }, [activeRoom])

  useEffect(() => {
    if (messagesData) {
      setMessages(messagesData.messages)
    }
  }, [messagesData])

  useEffect(() => {
    if(roomsData){
      setRooms((prev)=>{
        if(prev.length > 0) return prev;
        return roomsData.rooms
      })
    }
  }, [roomsData])


  
 

  useEffect(() => {
    if (!data?.newMessage) return

    setMessages((prev) => {
      const exists = prev.some((m) => m?.id === data.newMessage.id);
      if (exists) return prev;
      return [...prev, data.newMessage]
    })

  }, [data])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);



 useEffect(() => {

  const Params = new URLSearchParams(window.location.search)
  const username = Params.get("username");
  console.log(username)
  if(username){
    setCurrentUser(username)
  }
 }, [])

 

   if (!currentUser) {
    return (
      <Login handelJoin={handelJoin}/>
    )
  }
 

  

  return (
    <>
      <div className="chatapp flex bg-black">

       <Aside rooms={rooms}
       setActiveRoom={setActiveRoom}
       activeRoom={activeRoom}
       />

        <ChatInterface 
        messages={messages}
        handelClick={
          handelClick
        }
        handleEnter={handleEnter}
        value={value}
        bottomRef={bottomRef}
        handelchange={handelchange}
        />
      </div>
    </>
  )
}

export default App
