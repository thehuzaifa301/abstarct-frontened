import { useState,useEffect } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Portfolio from './Components/Portfolio.jsx'
import Pricing from './Components/Pricing.jsx'
import Navbar from './Components/Navbar'
import Home from './Home.jsx'
import Footer from './Components/Footer.jsx';
import Upload from './Components/Upload.jsx';
import Login from './Components/Login.jsx'
import Getorder from './Components/Getorder.jsx'
import { useNavigate } from 'react-router-dom'
function App() {
  const [login, setLogin] = useState(false)
  useEffect(() => {
    const checkdata = JSON.parse(localStorage.getItem('data'));
    if (checkdata) {
      if (
        checkdata.email === 'abstractdesign@gmail.com' &&
        checkdata.password === 'abstract123'
      ) {
        setLogin(true);
      } else {
        setLogin(false);
      }
    }
  }, [login]);
  return (
    <div className="bg-black">
      <Navbar login={login} setLogin={setLogin}/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/portfolio' element={<Portfolio login={login} />} />
        {/* <Route path='/pricing' element={<Pricing />} /> */}
        <Route path='/getorder' element={<Getorder login={login} />} />
        <Route path='/upload' element={<Upload />} />
        <Route path='/login' element={<Login login={login} setLogin={setLogin} />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
