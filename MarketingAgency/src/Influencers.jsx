import { useState,useEffect } from "react"
import Yash from "./assets/Yash.jpg"
import "./Influencers.css"

const influencers=[
            {
                id:1,
                name:"Yash Raymane",
                niche:"Fitness",
                followers:"1.2M",
                img : {Yash}
            },
            {
                id:2,
                name:"Kushal Sharma",
                niche:"Lifestyle",
                followers:"1M",
                img : {Yash}
            },

            {
                id:3,
                name:"Sarrah Lee",
                niche:"Tech",
                followers:"866K",
                img : {Yash}
            },

            {
                id:4,
                name:"Raj Kumar",
                niche:"Vloging",
                followers:"989K",
                img : {Yash}
            },
            {
                id:1,
                name:"Yogesh Chopra",
                niche:"Gaming",
                followers:"3.2M",
                img : {Yash}
            }
        ]


export default function Influencers({dark}){
    const[visible, setVisible]=useState(false);

    useEffect(()=>{
        setTimeout(() => setVisible(true), 100);
    },[])
        
        
    return (
        <>
        <section className={`influencer ${visible? "visible": ""}`}>

            <h2>
                 Meet Our <span className="highlight">Influencers</span>
            </h2>
            <p>
        We proudly manage top creators who help brands scale with
        authenticity and creativity.
      </p>

      <div className="influencer-grid">
                {influencers.map((inf)=>(
                    <div key={inf.id} className="influencer-card">
                        <img src={Yash} alt={inf.name} />
                        <h3>{inf.name}</h3>
                        <p>{inf.niche}</p>
                        <span>{inf.followers} Followers</span>
                        <button className="influencer-btn">Work With {inf.name}</button>
                    </div>
                ))}
      </div>
        </section>
        </>
    )
}