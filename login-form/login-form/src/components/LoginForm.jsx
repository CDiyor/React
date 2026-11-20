import { useState } from "react";
import './LoginForm.css';
export function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    function passwordToggle() {
        showPassword === false
            ? setShowPassword(true)
            : setShowPassword(false);
        showPassword === true
            ? setShowPassword(false)
            : setShowPassword(true);
    }
    return (
        <>
            <div>
                <input placeholder="Email" className="login-input"></input>
            </div>
            <div>
                <input
                    placeholder="Password"
                    className="login-input"
                    type={showPassword === true ? "text" : "password"}
                ></input>
                <button onClick={passwordToggle}>Show</button>
            </div>
            <button className="login-btn">Login</button>
            <button className="login-btn">Sign Up</button>
        </>
    );
}