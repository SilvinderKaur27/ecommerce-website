import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';

export function ChatMessage({ message, sender }) {
        // const message = props.message;
        // const sender = props.sender;
        // const { message, sender } = props;
        return(
          <div classNameName={
            sender==='user' 
            ? 'chat-message-user' 
            : 'chat-message-robot' 
          }>
            {sender === 'robot' && (
              <img src={RobotProfileImage} classNameName="image-chat"
               />
            )}
            <div classNameName="text-message">
              {message}
            </div>

            {sender === 'user' && (
              <img src={UserProfileImage} 
              classNameName="image-chat"
               />
            )}
            
          </div>
          );
      }