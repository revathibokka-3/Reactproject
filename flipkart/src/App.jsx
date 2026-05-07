import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Navbar'
import Footer from './Footer'
import Maindata from './Maindata'


function App() {
  

  return (
   < div>
     <Navbar/>
     <Maindata/>
     <Footer/>
     
    
    
   </div>
              
  )
      
}

export default App
