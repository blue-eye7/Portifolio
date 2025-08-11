import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Home.jsx'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import About from './About.jsx'
import Home from './Home.jsx'
import Carrer from './Carrer.jsx'

createRoot(document.getElementById('root')).render(
 <BrowserRouter>
  <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/education' element={<Carrer/>}></Route>

    
  </Routes>
 
 
 </BrowserRouter>
)
