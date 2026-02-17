import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import "./Login.css";

export default function Login(){
  const login = useAuthStore(s=>s.login);
  const nav = useNavigate();

  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [remember,setRemember]=useState(false);
  const [error,setError]=useState("");

  const submit=()=>{
    const ok=login(email,pass,remember);
    if(ok) nav("/");
    else setError("Invalid credentials");
  };

  return(
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <div className="login-form">
          <input type="text" placeholder="Email" onChange={e=>setEmail(e.target.value)} />
          <input type="password" placeholder="Password"
            onChange={e=>setPass(e.target.value)} />
          <label className="remember-me">
            <input type="checkbox" onChange={e=>setRemember(e.target.checked)}/>
            Remember me
          </label>
          <button className="btn-login" onClick={submit}>Login</button>
          {error && <p className="error-message">{error}</p>}
        </div>
      </div>
    </div>
  );
}
