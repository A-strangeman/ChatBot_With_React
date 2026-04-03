import { useState, } from 'react'
import './App.css'
import { ChatInput } from './components/ChatInput'
import {ChatMessages} from './components/ChatMessages'




      
function App() {
        const [chatMessages, setChatMessages] = useState([
          {
            message: "hello Chatbot",
            sender: "user",
            id: "id1",
          },
          {
            message: "hello, How can I help You?",
            sender: "robot",
            id: "id2",
          },
          {
            message: "Today Date",
            sender: "user",
            id: "id3",
          },

          {
            message: "it is march 31",
            sender: "robot",
            id: "id4",
          },
        ]);
        // const[chatMessages,setChatMessages] = array;
        // const chatMessages = array[0];
        // const setChatMessages = array[1];

        return (
          <div className="App-containeer">
            
            <ChatMessages chatMessages={chatMessages} />
            <ChatInput
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
            />
          </div>
        );
      }

export default App
