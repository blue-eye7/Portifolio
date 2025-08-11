import { useEffect, useState } from "react"
import axios from 'axios';
import { FaWhatsapp ,FaInstagram} from 'react-icons/fa';
import {MdEmail} from 'react-icons/md'
import styles from './Home.module.css'
import Sidebar from "./Sidebar";
import Navbar from "./Nav";


export default function Home(){





return<div>
<Navbar></Navbar>
<div className={styles.body}>

  
  
   <div className={styles.kural}>
    <h3>தெய்வத்தான் ஆகா தெனினும் முயற்சிதன் <br/>
        மெய்வருத்தக் கூலி தரும்.
    </h3>
    <h3>-Even though God be against, Effort is bound to pay the wages of labour.</h3>
 </div>
 
  <div className={styles.profilecard}>
    <h1>Gunaseelan Kalidass</h1>
    <h3>Web Developer</h3>
  </div>
  
  <div className={styles.socialmedia}>

  <div className={styles.contact} > 
    <a href="https://wa.me/916369917668" target="_blank" title="chat with me"><FaWhatsapp color="white" size={40}></FaWhatsapp></a>
    <a href="https://www.instagram.com/m.r_x_guna_x_7/" target="_blank" title="instagram"><FaInstagram color="white" size={40}></FaInstagram></a>
    <a href="mailto:mrguna2504@gmail.com" target="_blank" title="mail"><MdEmail color="white" size={40}></MdEmail></a>
  </div>

  </div>
  
</div>
</div>

}