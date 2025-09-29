import BrandIcon from "./assets/Brand.png";
import { useState,useEffect } from "react"
import AnalyticsIcon from "./assets/Analytics.png";
import MonetizationIcon from "./assets/Monetize.png"
import StrategyIcon from "./assets/Strategy.png";
import "./Services.css"

export default function Services() {

     const[visible, setVisible]=useState(false);
    
        useEffect(()=>{
            setTimeout(() => setVisible(true), 100);
        },[])
            

    return (
        <>
             <section className={`services ${visible? "visible": ""}`}>
                <h2 className="highlight">Our Services</h2>
                <p>Helping Infuencers Grow, Collaborate and Monetize Efficiently.</p>

                <div className="services-grid">
                    <div className="service-card">
                        <div className="service-icon">
                            <img src={BrandIcon} alt=" Brand Collaborations" />
                        </div>
                        <h3>Brand Collaborations</h3>
                        <p>Connect with top brands for meaningful partnerships.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon">
                            <img src={StrategyIcon} alt="Content Strategy" />
                        </div>
                        <h3>Content Strategy</h3>
                        <p>Plan and optimize your content to grow your audience faster.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon">
                            <img src={AnalyticsIcon} alt="Analytics & Growth" />
                        </div>
                        <h3>Analytics & Growth</h3>
                        <p>Track performance and scale your influence efficiently.</p>
                    </div>

                    <div className="service-card">
                        <div className="service-icon">
                            <img src={MonetizationIcon} alt="Monetization" />
                        </div>
                        <h3>Monetization</h3>
                        <p>Learn how to monetize your content and maximize revenue.</p>
                    </div>
                </div>
            </section>
        </>
    )
}