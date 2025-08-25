// src/pages/Login.tsx
import React, { useState } from "react";
import axios from "axios";

export default function Login(){
     const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e:React.FormEvent) => {
    e.preventDefault();
    try{
        const res = await axios.post("http://localhost:3000/auth/login", {
            email,
            password,
        });
        localStorage.setItem("token", res.data.token);
        setMessage("Logged in successfullt");
    }catch(err:any) {
        setMessage(err.esponse?.data?.message || "login failed");
    }
  };

    return (
        <div className=" flex flex-col items-center justify-center min-h-screen bg-gray-200">
            <form onSubmit={handleLogin} className="bg-white p-6 rounded-lg shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="btn mt-4 w-full">Login</button>
        <p className="text-sm mt-2 text-center text-gray-500">{message}</p>
      </form>
        </div>
    )

}