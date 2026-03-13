import "../styles/ChatList.css";
import "../icons/icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ChatUser from "./ChatUser";
import Loading from "./Loading";
import { useEffect, useState, type JSX } from "react";

interface Message {
  messageContent: string;
  sentTime: string;
  sender: boolean;
  read: boolean;
}

interface ChatUserType {
  chatroomId: number;
  messages: Message[];
  chatroomName: string;
  receiverId: number;
  name: string;
  avatar: string;
  status: string;
}

interface Props {
  chatUsers: ChatUserType[];
}

export default function ChatList({ chatUsers }: Props): JSX.Element {
    const [loading, setLoading] = useState<boolean>(true);
    const [search, setSearch] = useState("");

    const filteredUsers = chatUsers.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="chatListContainer">
            <div className="search">
                <FontAwesomeIcon icon={['fab', 'sistrix']} />
                <input type="text" placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="chatList">
                {
                    loading ? (
                        <>
                            <Loading />
                            <Loading />
                            <Loading />
                        </>
                    ) : (
                        filteredUsers.map((user) => (
                            <ChatUser
                                key={user.chatroomId}
                                username={user.name}
                                avatar={user.avatar}
                                chatroomId={user.chatroomId}
                                message={
                                user.messages[user.messages.length - 1].sender === false
                                    ? user.name + ": " + user.messages[user.messages.length - 1].messageContent
                                    : "You: " + user.messages[user.messages.length - 1].messageContent
                                }
                                time={new Date(user.messages[user.messages.length - 1].sentTime).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                                })}
                                unreadMessageCount={user.messages.filter((msg) => !msg.read).length}
                            />
                        ))
                    )
                }
            </div>
        </div>
    );
}