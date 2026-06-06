import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';

export function ChatMessage({ message, sender }) {
        // const message = props.message;
        // const sender = props.sender;
        // const { message, sender } = props;
        return(
          <div className={
            sender==='user' 
            ? 'chat-message-user' 
            : 'chat-message-robot' 
          }>
            {sender === 'robot' && (
              <img src={RobotProfileImage} className="image-chat"
               />
            )}
            <div className="text-message">
              {message}
            </div>

            {sender === 'user' && (
              <img src={UserProfileImage} 
              className="image-chat"
               />
            )}
            
          </div>
          );
      }