import { useState } from "react";
import styles from './About.module.css';
import cricket from './assets/cricket.jpg';
import clsx from 'clsx';
import Guna from './assets/guna.jpg';
import Navbar from "./Nav";

export default function About() {
  let hobbies = [
    {
      name: "Cricket",
      image: cricket,
      desc: "For me, cricket is the go-to thing in my life. Whenever I feel low or dejected, I forget all my worries when I play or watch the game. It taught me valuable lessons like teamwork, fighting spirit, and patience.",
      cardback:{title:"Achievements",content:["Runner Inter-college Zonal Tournament","State level tournament winner held at TCE winners","CM trophy Runners-Sivagangai district"]}
    },
    {
      name: "Movies",
      image: "https://wallpaperaccess.com/full/4560048.jpg",
      desc: "Cinema is my escape into different worlds. Watching movies lets me experience countless emotions and stories beyond my own life.",
      cardback:{title:"Favourite-Movies",content:["Jersy","sitaRamam","Soorarai potru","Dead poet Society"]}
    },
    {
      name: "BGMI",
      image: "https://wallpapers.com/images/hd/bgmi-parachute-landing-1y3cn7sploqanlop.jpg",
      desc: "BGMI is my go-to for fun with friends. The teamwork, strategy, and laughter make every match unforgettable.",
      cardback:{title:"Likes",content:["friends","Fun","Escape from reality"]}
    }
  ];

  return (
    <>
    <Navbar/>
    <div className={styles.about}>
      {/* Profile */}
      <div className={clsx(styles.cards, styles.profile)}>
        <div className={styles.cardInner}>
            <div className={styles.cardFront}>
                <h1>Gunaseelan K </h1>
                <p><span style={{fontWeight:"bold"}}>BE-EEE</span></p>
                <p>Kodambakkam, Chennai</p>
            </div>
            <div className={styles.cardBack}>
                <img src={Guna}></img>
            </div>
        </div>
      </div>

      {/* Inspiration */}
      <div className={styles.cards}>
        <h1 style={{textAlign:"center"}}>Inspiration</h1>
        <div className={styles.cardInner}>
        <div className={styles.cardFront}>
        <img src="https://i.pinimg.com/originals/bd/2f/29/bd2f290176e4e50540600ce92a847a3b.jpg" alt="Dhoni" />
        </div>
        <div className={styles.cardBack}>
        <p>
          Mahendra Singh Dhoni, also known as Thala, is a World Cup–winning captain who transformed Indian cricket. 
          His leadership, calmness under pressure, and decision-making inspire me greatly. 
          One of his quotes that inspired me a lot-
          <span className={styles.quotes}> “The process is more important than the results. And if you take care of the process, you will get the results.”</span>
        </p>
        </div>
        </div>
      </div>

      {/* Hobbies */}
      <div className={styles.hobbiesSection}>
        <h1 style={{textAlign:"center"}}>Hobbies</h1>
        <div className={styles.hobbiesSlider}>
          {hobbies.map((e, i) => (
            <div key={i} className={styles.hobbyCard}>
              <div className={styles.cardInner}>
                {/* Front */}
                <div className={styles.cardFront}>
                  <h2>{e.name}</h2>
                  <img src={e.image} alt={e.name} />
                  <p>{e.desc}</p>
                </div>
                {/* Back */}
                <div className={styles.cardBack}>
                  <h2>{e.cardback.title}</h2>
                  <ul>
                    {e.cardback.content.map((a)=>(<li key={a}>{a}</li>))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
