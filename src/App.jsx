import './App.css'
import { useState } from 'react';
import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import ChatHeader from './components/ChatHeader';

function App() {

   const [chatMessages, setChatMessages] = useState([]);

  return (
    <div className='app-container'>
      <ChatHeader />
      <ChatMessages 
        chatMessages={chatMessages}
      />
      <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  )
}
      
export default App
