import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import 'animate.css';
import Newlanding from './Components/Landing.jsx'
import Counting from './Components/Counting.jsx'
import Achivement from './Components/Achivement.jsx'
import  Reveiw from './Components/Reveiws.jsx';
import Bigbix from './Components/Bigbix.jsx'
import Choosing from './Components/Choosing.jsx';
import Order from './Components/Order.jsx';
function Home() {
  const [count, setCount] = useState(0)
  return (
    
     <div className='bg-black'>
     <Newlanding/>
     <Achivement name="Our orders"/>
     <Counting/>
     <Achivement name=" Services"/>
     <Bigbix/>
     <Achivement name="Why Choose us"/>
     <Choosing/>
     <Achivement name=" Reveiws"/>
     <Reveiw/>
     <Achivement name="For Order"/>
     <Order/>
     </div>
    
  )
}

export default Home
