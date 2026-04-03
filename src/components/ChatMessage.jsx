import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/user.png'
import './ChatMessage.css'

export function ChatMessage({ message, sender }) {
        // const sender = props.sender;
        // const message = props.message;
        // const {sender,message} = props;

        /*
        if(sender === "robot"){
          return (
          <div>
            <img src ="robot.png" width = "50"></img>
            {message}
          </div>
        );
        }
        */
        return (
          <div
            className={
              sender === "user" ? "chat-messages-user" : "chat-messages-robot"
            }
          >
            {sender === "robot" && (
              <img
                className="chat-message-profile"
                src={RobotProfileImage}
                
              ></img>
            )}
            <div className="chat-message-text">{message}</div>
            {sender === "user" && (
              <img
                className="chat-message-profile"
                src={UserProfileImage}
                
              ></img>
            )}
          </div>
        );
      }
      