import { useState, useEffect } from "react";
import heroImg from "./assets/undraw_marketing_vz5j.png";
import heroImgDark from "./assets/image.png";
import "./Hero.css";
import { Link } from "react-router";



export default function Hero({dark}){
    const[visible, setVisible]= useState(false);

    useEffect(()=>{
        setTimeout(() => setVisible(true), 100);
    }, [])
    return (
        <>
        <section id="home" className={`hero ${visible? "visible"  : ""}`}>
        <div className="hero-content">
            <h1>
                <span className="highlight">ONE MCN</span>
            </h1>
            <p>
                Connecting <strong>brands</strong> with the right{" "}
          <strong>influencers</strong> to unlock your growth.
            </p>

            <div className="hero-buttons">
                <Link to="/work-with-us" className="btn-primary">Work With US</Link>
                <Link to="/influencers" className="btn-secondary">Meet Influencers</Link>
            </div>
        </div>

        <div className="hero-img">
            <img 
            src={dark? heroImgDark : heroImg}
             alt="Marketing image" 
             loading="lazy"
             width="450"
             height="290"
             />
        </div>
        </section>
        </>
    )
}