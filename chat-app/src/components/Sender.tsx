import "../styles/Sender.css";

export default function Sender({avatar, time, messageContent}: {avatar: string, time: string, messageContent: string}) {
    return (
        <div className="senderContainer">
            <div className="avatarAndTime">
                <img src={avatar} alt="user" className="userAvatar" />
                <p className="time">{time}</p>
            </div>

            <div className="senderMessage">
                <p className="messageText">{messageContent}</p>
            </div>
        </div>
    );
}