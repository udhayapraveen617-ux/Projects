import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ChangePin() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [newpassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error,setError] = useState("");

  const handleChangePin = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!phone || !password || !newpassword) {
      setError("All fields are required");
      return;
    }
try {
  const res = await fetch("http://localhost:3000/api/changepin", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
  phone,
  password,
  newPassword: newpassword,
})
  });
  const data = await res.json();

  if (!res.ok) {
   throw new Error(data.message);
  } 

  setMessage(data.message);
  setPhone("");
  setPassword("");
  setNewPassword("");
}
catch (error) {
  setError(error.message);
}
  };

    const handleLogout = async () => {  
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3000/api/exit", {
        method: "POST",
        headers: {  Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.removeItem("token",data.token);
        navigate("/login")
        alert("Thank you for the vist.");
      } else {
        alert(data.message);
      }
    }

  return (
    <div
    className="min-h-screen flex items-center justify-center bg-blue-500">
      <form 
      onSubmit={handleChangePin} 
      className="bg-white p-6 rounded shadow-md w-80 space-y-4"
      >
        <h2
        className="text-2xl font-semibold text-center text-black">
          change PIN
        </h2>

        <input
          type="text"
          placeholder="Phone Number"
          maxLength={10}
          className="w-full border p-2 rounded text-black"
          onChange={(e) => setPhone(e.target.value)}
          />

          <input
          type="password"
          placeholder="Old PIN"
          maxLength={4}
          className="w-full border p-2 rounded text-black"
          onChange={(e) => setPassword(e.target.value)}
          />

          <input
          type="password"
          placeholder="New PIN"
          maxLength={4}
          className="w-full border p-2 rounded text-black"
          onChange={(e) => setNewPassword(e.target.value)}
          />
          <button 
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-700 transition">
            Change PIN
          </button>
          {error && (
          <p className="text-red-600 text-center text-sm">
            {error}
          </p>
        )}

        {message && (
          <p className="text-green-600 text-center text-sm">
            {message}
          </p>
        )}

      </form>
<button
        onClick={handleLogout}
        className="absolute bottom-10 right-10 bg-red-500 text-white px-7 py-3 rounded hover:bg-red-700 transition"
      >
        Exit
      </button>
  </div>
  );
}


