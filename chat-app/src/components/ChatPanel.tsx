import "../styles/ChatPanel.css";
import Sender from "./Sender";
import Receiver from "./Receiver";
import "../icons/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { BOT_REPLIES } from "../data/mockreply";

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

interface Props {
  chatUsers: ChatUser[];
  onNewMessage: (chatroomId: number, message: Message) => void;
  onMarkAsRead: (chatroomId: number) => void;
}

export default function ChatPanel({ chatUsers, onNewMessage, onMarkAsRead }: Props) {
  const { id } = useParams<{ id: string }>();
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatUser = chatUsers.find((c) => c.chatroomId === Number(id)) ?? null;
  const chatContent = chatUser?.messages ?? [];
  const [isBotTyping, setIsBotTyping] = useState(false);

  useEffect(() => {
    setInputValue("");
    if (id) {
      onMarkAsRead(Number(id));
    }
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatContent]);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed || !chatUser) return;

    const newMessage: Message = {
      messageContent: trimmed,
      sentTime: new Date().toISOString(),
      sender: true,
      read: true,
    };

    onNewMessage(chatUser.chatroomId, newMessage);
    setInputValue("");

    setIsBotTyping(true);
    const delay = 1000 + Math.random() * 1000;
    setTimeout(() => {
      const botMessage: Message = {
        messageContent: BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)],
        sentTime: new Date().toISOString(),
        sender: false,
        read: true,
      };
      onNewMessage(chatUser.chatroomId, botMessage);
      setIsBotTyping(false);
    }, delay);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="chatPanelContainer">
      <div className="chatPanelHeader">
        <h1>{chatUser?.chatroomName}</h1>
        <p className="chatuser">
          From: <span>{chatUser?.name}</span>
        </p>
      </div>

      <div className="chatPanelBody">
        <div className="chatPanelMessages">
          {chatContent.map((msg, index) =>
            msg.sender ? (
              <Receiver key={index} messageContent={msg.messageContent} />
            ) : (
              <Sender
                key={index}
                avatar={chatUser?.avatar || ""}
                time={new Date(msg.sentTime).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                messageContent={msg.messageContent}
              />
            )
          )}

          {isBotTyping && (
            <Sender
              avatar={chatUser?.avatar || ""}
              time=""
              messageContent="..."
            />
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatPanelInput">
          <FontAwesomeIcon icon={["far", "face-smile"]} className="smileIcon" />
          <input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="chatPanelSendIcons">
            <FontAwesomeIcon icon={["fas", "paperclip"]} className="paperclipIcon" />
            <div className="paperPlaneIconContainer" onClick={handleSend} style={{ cursor: "pointer" }}>
              <FontAwesomeIcon icon={["far", "paper-plane"]} className="paperPlaneIcon" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}