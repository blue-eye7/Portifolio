import Navbar from "./Nav";
import styles from './Carrer.module.css'


export default function Carrer(){

    let courses=[
        {
            Degree:"HSC",
            Percentage:82,
            Marks:"492/600",
            Institute:"DGM hr sec school-Sethiyathope",
            year:"2019-2020"

        }
        ,{
            Degree:"Bachelor of Engineering",
            Percentage:75,
            CGpa:7.5,
            Institute:"ACGCET-Karaikudi",
            year:"2020-2024"
        },
        {
            Degree:"JAVA Fullstack Web development",
            Institute:"Q-spiders-vadapalani",
            year:"2024-2025"
        }

    ]
    return(
        <>
        <Navbar/>
        <div className={styles.outer}>
            <div className={styles.inner}>
            {
                courses.map((e,i)=>(
                    <div key={i} className={styles.cards}>
                            <h2>{e.Degree}</h2>
                            <p>Institute Name:{e.Institute}</p>
                           {e.Percentage&& <h4>Percentage:{e.Percentage}</h4>}

                            {e.Marks&& <h4>Marks:{e.Marks}</h4>}

                            {e.CGpa&&<h4>Cgpa:{e.CGpa}</h4>}
                            <p>Duration-{e.year}</p>
                    </div>
                ))
            }
            </div>
        </div>

        
        </>
    )
}