import { useState,useEffect } from "react";
import AboutImg from "./assets/AboutImg.png"
import AboutDarkImg from "./assets/AboutDarkImg.png"
import "./About.css"

export default function About({dark}) {

    const[visible, setVisible]= useState(false);
    
        useEffect(()=>{
            setTimeout(() => setVisible(true), 100);
        }, [])
    return (
        <>
            <section id="about" className={`about ${visible? "visible" : ""}`}>
                <div className="about-inner">
                    <div className="about-text">
                        <h2>ABOUT <span className="highlight">ONE MCN</span></h2>
                        <p>At <strong>ONE MCN</strong>, we specialize in connecting brands with the
                            right influencers to build authentic collaborations that drive results.
                            Our mission is to create meaningful partnerships where creators and
                            companies grow together.
                        </p>
                        <p>
                            Whether you're a <strong>brand</strong> looking to scale or an
                            <strong> influencer</strong> aiming to work with top companies,
                            we make it simple, transparent, and impactful.
                        </p>
                    </div>

                    <div className="about-img">
                        <img 
                        src={dark? AboutDarkImg : AboutImg } 
                        alt="ABOUT ONE MCN"
                        loading="lazy"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}