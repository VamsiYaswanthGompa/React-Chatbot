import { useState } from 'react'
import { Chatbot } from 'supersimpledev'

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function SendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];

  setChatMessages(newChatMessages);

  const response = Chatbot.getResponse(inputText);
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
    return(
        <div className="input-container">
          <input className="chat-input" type="text" placeholder="send a message to chatbot" size="30" onChange={saveInputText} value={inputText}></input>
          <button onClick={SendMessage}>Send</button>
        </div>
    );
  }
