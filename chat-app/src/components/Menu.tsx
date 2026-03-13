import "../styles/Menu.css";
import user from "../assets/avatar.jpg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import "../icons/icons";

export default function Menu() {
    return (
        <div className="menuContainer">
            <div className="avatarContainer">
                <img src={user} alt="avatar" className="avatar" />
                <p className="avatarName">Vinzecta</p>
            </div>  

            <div className="actions">
                <div className="actionContainer">
                    <FontAwesomeIcon icon={['far', 'house']} className="actionIcon" />
                    <p className="actionText">PROPERTIES</p>
                </div>  

                <div className="actionContainer clicked">
                    <FontAwesomeIcon icon={['far', 'message']} className="actionIcon clickedText" />
                    <p className="actionText clickedText">MESSAGES</p>
                </div>

                <div className="actionContainer">
                    <FontAwesomeIcon icon={['far', 'calendar']} className="actionIcon" />
                    <p className="actionText">CALENDAR</p>
                </div>

                <div className="actionContainer">
                    <FontAwesomeIcon icon={['fas', 'tag']} className="actionIcon" />
                    <p className="actionText">OFFERS</p>
                </div>

                <div className="actionContainer">
                    <FontAwesomeIcon icon={['far', 'file-lines']} className="actionIcon" />
                    <p className="actionText">DOCUMENTS</p>
                </div>

                <div className="actionContainer">
                    <FontAwesomeIcon icon={['fas', 'gear']} className="actionIcon" />
                    <p className="actionText">SETTINGS</p>
                </div>
            </div>
        </div>
    );
}