import { useState, useEffect } from 'react'
import ChatMessages from './components/ChatMessages';
import { ChatInput } from './components/ChatInput';
import { Chatbot } from 'supersimpledev'


import './App.css'


function App() {
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')));
  useEffect(() => { Chatbot.addResponses({ "fam": "bam" }) }, []);
  useEffect(() => { localStorage.setItem('messages', JSON.stringify(chatMessages)) }, [chatMessages]);

  function clearStorage() {
    setChatMessages([]);
  }
  //const [chatMessages,setChatMessages]=array;
  //const chatMessages = array[0];
  // const setChatMessages = array[1];
  return (
    <div className="app-container">
      {chatMessages.length === 0 ? (
        <p className="empty-message"> Welcome to the chatbot</p>
      ) : (
        <ChatMessages chatMessages={chatMessages} />
      )}

      <div><ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      /><button onClick={clearStorage} /></div>

    </div>
  );
}

export default App
