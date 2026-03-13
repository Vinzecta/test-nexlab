import "../styles/ChatPage.css";
import Menu from "../components/Menu";
import Header from "../components/Header";
import ChatInterface from "../components/ChatInterface";

export default function ChatPage() {
    return (
        <section className="background">
            <div className="chatboxContainer">
                <Menu />
                <div className="chatInterface">
                    <Header />
                    <ChatInterface />
                </div>
            </div>
        </section>
    )
}