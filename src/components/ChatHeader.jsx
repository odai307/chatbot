const ChatHeader = () => {
  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <img src="/robot.png" alt="Chatbot" className="chat-header-icon" />
        <div className="chat-header-text">
          <h1 className="chat-header-title">SimpleChat</h1>
          <p className="chat-header-subtitle">Powered by Premium Chatbot</p>
        </div>
      </div>
      <div className="chat-header-status">
        <span className="status-dot"></span>
        <span>Online</span>
      </div>
    </header>
  );
};

export default ChatHeader;
