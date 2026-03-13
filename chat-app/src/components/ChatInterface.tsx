import ChatList from "./ChatList";
import "../styles/ChatInterface.css";
import ChatPanel from "./ChatPanel";
import { useState } from "react";
import { chatContentMerge } from "../data/mergedata";
import { useParams } from "react-router-dom";
import "../icons/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Message {
  messageContent: string;
  sentTime: string;
  sender: boolean;
  read: boolean;
}

interface ChatUser {
  chatroomId: number;
  messages: Message[];
  chatroomName: string;
  receiverId: number;
  name: string;
  avatar: string;
  status: string;
}

export default function ChatInterface() {
  const [chatUsers, setChatUsers] = useState<ChatUser[]>([...chatContentMerge]);
  const { id } = useParams();

  const handleMarkAsRead = (chatroomId: number) => {
        setChatUsers((prev) =>
            prev.map((user) =>
            user.chatroomId === chatroomId
                ? { ...user, messages: user.messages.map((msg) => ({ ...msg, read: true })) }
                : user
            )
        );
    };

  const handleNewMessage = (chatroomId: number, message: Message) => {
    setChatUsers((prev) =>
      prev.map((user) =>
        user.chatroomId === chatroomId
          ? { ...user, messages: [...user.messages, message] }
          : user
      )
    );
  };

  return (
    <div className="chatInterfaceContainer">
      <ChatList chatUsers={chatUsers} />
      {
        !id ? (
          <div className="selectChatContainer">
            <FontAwesomeIcon icon={['far', 'message']} className="messageIcon" />
            <p className="selectText">Select a user to chat!</p>
          </div>
        ) : <ChatPanel chatUsers={chatUsers} onNewMessage={handleNewMessage} onMarkAsRead={handleMarkAsRead} />
      }
    </div>
  );
}