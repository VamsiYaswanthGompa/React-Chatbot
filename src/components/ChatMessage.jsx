import RobotImage from '../assets/robot.png'
import UserImage from '../assets/user.png'

export function ChatMessage({ message, sender }) {
return (
    <div className={sender === 'user' ? 'message-user' : 'message-robot'}>
        {sender === 'robot' && <img src={RobotImage} className="user"/>}
        <div className="text-message">{message}</div>
        {sender === 'user' && <img src={UserImage} className="user"/>}
    </div>
);
}
