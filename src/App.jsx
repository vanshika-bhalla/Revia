import {Home} from './pages/Home/Home'
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Auth } from './pages/Auth/auth';
import { Marketplace } from './pages/Marketplace/Marketplace';
import { Sell } from './pages/sell/Sell';
import { Sign } from './pages/auth/Sign';
function App() {


  return (
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/auth" element={<Auth/>}></Route>
      <Route path="/marketplace" element={<Marketplace/>}></Route>
      <Route path="/sell" element={<Sell/>}></Route>
      <Route path="/sign" element={<Sign/>}></Route>
    </Routes>
  )
}

export default App;
