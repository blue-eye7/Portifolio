
 import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import Sidebar from "./Sidebar";
import styles from './Nav.module.css';

export default function Navbar(){
  let[show,setshow]=useState(false)
  function handleshow(){
    setshow(!show)
  }


    return(<nav className={styles.nav}>

       <FiMenu onClick={handleshow} color="yellow" size={20}></FiMenu>
        <h1 style={{color:"rgba(255, 255, 255, 0.12)"}}>Welcome</h1>
       <Sidebar click={handleshow} show={show}/>
    </nav>)
}