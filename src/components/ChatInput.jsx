import { useState } from "react";
import ChatBot from 'premium-chatbot';

const ChatInput = ({ chatMessages, setChatMessages }) => {

  const [inputText, setInputText] = useState('');

  function handleChange(e) {
    setInputText(e.target.value);
  }

  function sendMessage(e) {

    e.preventDefault();

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ]

    setChatMessages(newChatMessages);

    const response = ChatBot.getResponse();

      setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setInputText('');
  }


  return (
    <form action="">
      <div className="chat-input-container">
        <input 
          type="text"
          placeholder='Send a message to Chatbot'
          onChange={handleChange}
          value={inputText}
          className="chat-input"
        />
      <button
        onClick={sendMessage}
        className="send-btn"
      >
        Send
      </button>
      </div>
    </form>
   
  )
}

export default ChatInput
