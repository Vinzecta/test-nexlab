import "../icons/icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import "../styles/Header.css";

export default function Header() {
    return (
        <div className="headerContainer">
            <div className="header">
                <div className="statusContainer">
                    <p>Status: Sale</p>
                    <FontAwesomeIcon icon={['fas', 'caret-down']} className="notificationIcon" />
                </div>

                <FontAwesomeIcon icon={['far', 'bell']} className="notificationIcon" />
            </div>

            <h1>Chat</h1>
        </div>
    );
}