import { useNavigate } from "react-router-dom";


import { useState } from "react";

export default function Withdraw() {
  const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [amount, setAmount] = useState("");
    const [balance, setBalance] = useState(null);
    const navigate = useNavigate();
  
    //  Check Balance
    const handleWithdraw = async () =>{
        setMessage("");
        setBalance(null);
        if(!phone || !amount){
          setMessage("Please fill in all fields");
          return;
        }
      try {
        const res = await fetch("http://localhost:3000/api/withdraw", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            phone,
            amount
          })
        });
  
        const data = await res.json();
  
        if (!res.ok) {
         throw new Error(data.message);
        } 
         setMessage(data.message);
          setBalance(data.balance);
      } catch (error) {
        alert(error.message || "Server error");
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
    <div className="h-screen flex items-center justify-center bg-blue-500">
      <div className="bg-white p-8 rounded-lg shadow-lg w-80 text-center text-black">
        <form onSubmit={(e) => {
          e.preventDefault();
          handleWithdraw();
        }}>
          <h1 className="text-xl font-bold mb-4">
          You choose to Withdraw Amount
        </h1>
         <input
          type="text"
          value={phone}
           onChange={(e) => setPhone(e.target.value)}
          placeholder="PhoneNumber"
          maxLength={10}
          className="w-full border rounded px-3 py-2 mb-4 text-center text-black"
        />
        <input
          type="text"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
          placeholder="Enter Amount"
          className="w-full border rounded px-3 py-2 mb-4 text-center text-black"
        />
        
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded mt-4">Enter</button>
         <button onClick={handleLogout} className="absolute bottom-50 right-10 bg-red-500 text-white px-7 py-3 rounded hover:bg-red-700 transition">
        Exit
      </button>
      {message && <p className="text-green-600 font-semibold mt-3">{message}</p>}
      {balance !== null && (
          <p className="text-center text-green-600 font-semibold mt-3">
            Your Balance: ${balance}
          </p>
        )}

        </form>
        
      </div>
    </div>
  );
}