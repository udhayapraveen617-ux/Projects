import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Dashboard from './Pages/login.jsx'
import Withdraw from './Pages/withdraw.jsx'
import Deposit from './Pages/deposit.jsx'
import Balance from './Pages/balance.jsx'
import MiniStatement from './Pages/ministatement.jsx'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import ChangePin from './Pages/pin.jsx'


createRoot(document.getElementById('root')).render(
<BrowserRouter>
<Routes>
  <Route path="/login" element={<App />} />
  <Route path="/dashboard" element={<Dashboard />} /> 
  <Route path="/withdraw" element={<Withdraw/>} /> 
  <Route path="/deposit" element={<Deposit/>} />
  <Route path="/checkbalance" element={<Balance/>} />
  <Route path="/pinchange" element={<ChangePin/>} />
  <Route path="/ministatement" element={<MiniStatement/>} />
</Routes>
</BrowserRouter>
)
