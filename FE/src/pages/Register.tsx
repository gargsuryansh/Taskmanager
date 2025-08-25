import { useState } from "react";
import axios from "axios";

export default function Register(){
    const [email , setEmail] = useState("");
    const [password , setpassword] = useState("");
    const [message , setMessage] = useState("");

    const handleRegister = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try{
            const res = await axios.post("http://localhost:3000/auth/register", {
                email,
                password
            })
            setMessage("registered successfully");

        }catch(err:any){
            setMessage(err.response?.data?.message  || " Registration failed");

        }
    }
    return(
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-300">
            <form onSubmit={handleRegister}  className="bg-gray-100 p-6 rounded-lg shadow-md w-80">
                <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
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
                     onChange={(e) => setpassword(e.target.value)}
                     required
                     />
                     <button className="btn mt-4 w-full">Register</button>
                     <p className="text-sm mt-2 text-center text-gray-600">{message}</p>
            </form>
        </div>
    )

}