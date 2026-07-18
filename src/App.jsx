import {Home} from './pages/Home/Home'
import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Auth } from './pages/Auth/auth';
import { Marketplace } from './pages/Marketplace/Marketplace';

function App() {


  return (
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/auth" element={<Auth/>}></Route>
      <Route path="/marketplace" element={<Marketplace/>}></Route>
    </Routes>
  )
}

export default App;
