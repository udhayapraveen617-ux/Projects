import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });
      const data = await response.json();
      if (response.ok) {
        navigate("/dashboard");
         localStorage.setItem("token", data.token);
      } else {
        alert(data.message);
      }
  } 
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-500">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-72 space-y-4">
        <h2 className="text-2xl text-black font-semibold text-center mb-6">HDFC BANK</h2>

        <input
          type="text"
          placeholder="PhoneNumber"
          maxLength={10}
          inputMode="numeric"
          pattern="[0-9]*"
          className="w-full border p-2 rounded text-black"
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="password"
          placeholder="PIN"
          maxLength={4}
          inputMode="numeric"
          pattern="[0-9]*"
          className="w-full border p-2 rounded text-black"
             onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-700 transition">
          Enter
        </button>
      </form>
    </div>
  );
}
