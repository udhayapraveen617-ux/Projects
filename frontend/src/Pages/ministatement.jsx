import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MiniStatement() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [balance, setBalance] = useState(null);
  const [transactions, setTransactions] = useState([]);

  const handleMiniStatement = async (e) => {
    e.preventDefault(); // ✅ Prevent form reload

    setMessage("");
    setBalance(null);
    setTransactions([]);

    if (!phone) {
      setMessage("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/ministatement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ phone })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      // ✅ backend returns balance & transaction only
      setBalance(data.balance);
      setTransactions(data.transaction);

    } catch (error) {
      alert(error.message);
    }
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3000/api/exit", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`  // ✅ fixed
      }
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.removeItem("token"); // ✅ fixed
      navigate("/login");
      alert("Thank you for the visit.");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-500">
      
      {/* ✅ Move onSubmit here */}
      <form 
        onSubmit={handleMiniStatement}
        className="bg-white p-6 rounded shadow w-72 space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-6 text-black">
          Mini-Statement
        </h2>

        <input
          type="text"
          placeholder="PhoneNumber"
          maxLength={10}
          className="w-full border p-2 rounded text-black"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Enter
        </button>

        {message && (
          <p className="text-red-600 text-center text-sm font-semibold mt-1">
            {message}
          </p>
        )}

       { message && <p className="text-red-600 text-center text-sm font-semibold mt-1">{message}</p> } 
       {balance !== null && ( <p className="text-center text-green-600 font-semibold mt-3"> Your Balance: ${balance} </p> )}
        {transactions.length > 0 && ( <div className="mt-4">
           <h3 className="text-lg font-semibold mb-2 text-black">Last 5 Transactions:</h3> 
           <ul className="list-disc list-inside text-black"> 
            {transactions.map((txn, index) => (
               <li
                key={index} className="text-left"> {txn.type} - ${txn.balance} on {new Date(txn.createdAt).toLocaleString()} 

            </li>
           ))}
            </ul>
             </div> )}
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