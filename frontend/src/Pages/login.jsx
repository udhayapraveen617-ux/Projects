import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [email, setEmail] = useState("");
  const [transactions, setTransactions] = useState([]);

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
      alert(data.message);
    } else {
      alert(data.message);
    }
  }

 useEffect(() => {
  const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3000/api/profile", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      setName(data.name);       
      setBalance(data.balance); 
      setEmail(data.email);
      console.log(data.transaction);
      setTransactions(data.transaction || []);
    } else {
      alert(data.message);
    }
  };

  fetchProfile();
}, []);


  return (
    <div className="min-h-screen relative bg-blue-500 text-white">
      <div className="bg-white  rounded-2xl right-5 z-10 fixed top-3 " >
      <div className="relative">
         <button
         onClick={() => setShowProfile(!showProfile)}
         className="flex items-center gap-3 px-4 py-3">
         <div className="avatar">
  <div className="ring-primary ring-offset-base-100 w-14 rounded-full ring-2 ring-offset-2 ">
    <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" alt="Profile" />
  </div>
</div>
          <div className="flex flex-col">
  <h1 className="text-black font-semibold">
    {name}
  </h1>

  <p className="text-green-600 text-sm font-bold">
    ₹ {balance}
  </p>
</div>
       <div className="flex w-full justify-center">
  <kbd className="kbd">▼</kbd>
</div>
       </button>

       {showProfile && (
        <div className="absolute right-0 mt-2 w-80 bg-white text-black rounded-xl shadow-lg p-4 z-50">
          <h3 className="font-semibold text-lg">{name}</h3>
          <p className="text-sm text-gray-600">{email}</p>
          <p className="mt-2 font-bold text-green-600">Balance: ₹ {balance}</p>
          <hr className="my-3" />
          <h4 className="font-semibold mb-2">Last 5 Transactions</h4>
          {transactions.length === 0 ? (
            <p className="text-sm text-gray-500">
              No transactions found.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {transactions.map((txn, index) => (
                <li key={index} className="flex justify-between items-center">
                  <div>
                    <span className="font-medium">{txn.type}</span>
                    <span className="text-gray-500 text-xs ml-2">
                      {new Date(txn.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <span className={txn.type === "Deposit" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                    {txn.type === "Deposit" ? "+" : "-"}₹{txn.balance}
                  </span>
                </li>
              ))}
            </ul>
            )}
          <button 
          onClick={handleLogout}
             className="w-full mt-4 bg-red-500 text-white py-2 rounded hover:bg-red-700 transition"
>          Logout
        </button>
        </div>
         )}      
       </div>
      </div>
           <div className="absolute inset-0 flex  items-center justify-center">
               <h2 className="font-semibold text-2xl text-white">Select any one Option</h2>
           </div>
  
      {/* Main Content */}
      <div className="flex absolute inset-0.5 justify-between px-10 mt-50">
        <div className="flex flex-col space-y-30">


       
          <button 
          className="bg-indigo-800 px-20 py-5  hover:-translate-x-3 rounded shadow hover:bg-blue-700 transition" onClick={() =>navigate("/deposit")}>
            Deposit
          </button>
          <button 
          className="bg-indigo-800 px-20 py-5  hover:-translate-x-3 rounded shadow hover:bg-blue-700 transition" onClick={() =>navigate("/ministatement")}>
            Mini Statement
          </button>
          <button
           className="bg-indigo-800 px-20 py-5  hover:-translate-x-3 rounded shadow hover:bg-blue-700 transition" onClick={() =>navigate("/pinchange")}>
            Pin Change
          </button>
        </div>

        <div className="flex flex-col space-y-30">
          <button 
          className="bg-indigo-800 px-20 py-5 rounded shadow hover:bg-blue-700 hover:-translate-x-3 transition" onClick={() =>navigate("/withdraw")}>
            Withdraw
          </button>
          <button
           className="bg-indigo-800  hover:-translate-x-3 px-20 py-5 rounded shadow hover:bg-blue-700 transition" onClick={() =>navigate("/checkbalance")}>
            Check Balance
          </button>
          <button
           onClick={handleLogout} className="bg-red-500 hover:-translate-x-3 px-20 py-5 rounded shadow hover:bg-red-700 transition">
            Exit
          </button>
        </div>

      </div>
    </div>
  );
}




