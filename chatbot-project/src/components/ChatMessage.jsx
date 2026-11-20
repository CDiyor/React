

import { useState } from 'react';
import RobotProfilImage from '../assets/robot.png'
import UserProfilImage from '../assets/user.png'
import './ChatMessage.css';
import dayjs from 'dayjs';
import { useRef } from 'react';


export function ChatMessage({ message, sender }) {
    const time = useRef(dayjs().valueOf());

    //const message = props.message;
    //const sender = props.sender;
    //const { message, sender } = props;

    /*if (sender === "robot") {
      return (
        <div>
          <img src="robot.png" width="50" />
          {message}
        </div>
      );
    }*/

    return (
        <div
            className={
                sender === "user" ? "chat-message-user" : "chat-message-robot"
            }
        >
            {sender === "robot" && (
                <img src={RobotProfilImage} className="chat-message-profil" />
            )}
            <div className="chat-message-text">{message} <div className="time-text">{dayjs(time.current).format('h:mma')}</div> </div>



            {sender === "user" && (
                <img src={UserProfilImage} className="chat-message-profil" />
            )}
        </div>
    );
}

