
import {Link} from 'react-router-dom'
import { FaHome, FaGraduationCap, FaInfoCircle } from "react-icons/fa";
import styles from './Sidebar.module.css'
import { useState } from 'react';
import{FiX } from "react-icons/fi"

export default function Sidebar({show,click}){
   
    function handleclick(){
        click();
    }



    return (
        
        <div className={show?styles.show:styles.hide}  >
           
            <FiX color='white' onClick={handleclick}></FiX>
            <div className={styles.icon} >
                <FaHome style={{color:"black"}} size={100}></FaHome>
                <Link to="/" >Home</Link>
            </div>
            <div className={styles.icon} >
                <FaInfoCircle size={100} color='black'></FaInfoCircle>
                <Link to='/about'>About</Link>
            </div>

            <div className={styles.icon}>
            <FaGraduationCap size={100} color='black'></FaGraduationCap>
            <Link to='/education'>Educational details</Link>
            </div>
        </div>
    )
}