import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Balance() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [amount, setAmount] = useState(null); 

  //  Check Balance
  const handleCheckBalance = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/checkbalance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phone,
          password
        })
      });

      const data = await res.json();

      if (res.ok) {
        setAmount(data.balance);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(error.message || "Server error");
    }
  };
   //  Logout
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/api/exit", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.removeItem("token");
        navigate("/login");
        alert("Thank you for the visit.");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-500">

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="absolute bottom-10 right-10 bg-red-500 text-white px-7 py-3 rounded hover:bg-red-700 transition"
      >
        Exit
      </button>

      {/* Balance Form */}
      <div className="bg-white p-6 rounded shadow w-80 space-y-4">
        <h2 className="text-2xl font-semibold text-center mb-4 text-black">
          Check Balance
        </h2>

        <input
          type="text"
          placeholder="Phone Number"
          maxLength={10}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border p-2 rounded text-black"
        />

        <input
          type="password"
          placeholder="Pin"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded text-black"
        />

        <button
          onClick={handleCheckBalance}
          className="w-full bg-blue-500 text-white py-2 rounded mt-2 hover:bg-blue-700 transition"
        >
          Enter
        </button>

        {amount !== null && (
          <p className="text-center text-green-600 font-semibold mt-3">
            Your Balance: ${amount}
          </p>
        )}
      </div>
    </div>
  );
}