import "../styles/Receiver.css";

export default function Receiver({messageContent}: {messageContent: string}) {
    return (
        <div className="receiverContainer">
            <div className="receiverMessage">
                <p className="receiverMessageText">{messageContent}</p>
            </div>
        </div>
    );
}