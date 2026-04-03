import { ChatMessage } from "./ChatMessage";
import {useEffect , useRef} from 'react'
import './ChatMessages.css'

export function ChatMessages({ chatMessages }) {
        const chatMessageRef = useRef(null);
        useEffect(()=>{
          const containeerElem = chatMessageRef.current;
          if(containeerElem){
            containeerElem.scrollTop = containeerElem.scrollHeight;
          }
        },[chatMessages])
        return (
          <div className="Chat-messages-column" ref = {chatMessageRef}>
            {chatMessages.map((chatmessage) => {
              return (
                <ChatMessage
                  message={chatmessage.message}
                  sender={chatmessage.sender}
                  key={chatmessage.id}
                />
              );
            })}
          </div>
        );
      }