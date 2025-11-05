
import ChatMessage from "./ChatMessage";
import { useEffect, useRef } from "react";


const ChatMessages = ({ chatMessages }) => {

  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);


 return (
    <div className="chat-messages-container"
      ref={chatMessagesRef}
    >
      {chatMessages.length === 0 ? (
        <p className="welcome-message">Welcome to the chatbot project! Send a message using the textbox below</p>
      ): (
        chatMessages.map((chatMessage) => {
        return (
        <ChatMessage 
          message={chatMessage.message}
          sender={chatMessage.sender}
          key={chatMessage.id}
        />
      )
    })
      )}
    </div>
  )
}

export default ChatMessages
