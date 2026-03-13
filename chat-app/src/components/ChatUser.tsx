import "../styles/ChatUser.css";
import { useNavigate } from "react-router-dom";

export default function ChatUser({username, avatar, chatroomId, message, time, unreadMessageCount}: {username: string, chatroomId: number, avatar: string, message: string, time: string, unreadMessageCount: number}) {
    const navigate = useNavigate();
    return (
        <div className="chatUserContainer" onClick={() => navigate(`/chat/${chatroomId}`)}>
            <p className="chatTime">{time}</p>

            <div className="chatUser">
                <img src={avatar} alt="user avatar" className="userAvatar" />

                <div className="userInfo">
                    <p className="userName">{username}</p>

                    <div className="lastMessage">
                        <p className="message">{message}</p>
                        {
                            unreadMessageCount === 0 ? null : (
                                <div className="unreadMessageCount">
                                    <p>{unreadMessageCount}</p>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}