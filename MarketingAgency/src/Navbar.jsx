import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Navbar({dark, onToggleDark}){
    const [open, setOpen]= useState(false);
    // const[ active, setActive]=useState("home");

    // const handleClick = (section) =>{
    //     setActive(section);
    //     setOpen(false);
        
    // }

    //close menu when resizing to desktop

    useEffect(()=>{
     const onResize= () =>{
        if(window.innerWidth > 768) setOpen(false)}
     window.addEventListener("resize", onResize);
     return () => window.removeEventListener("resize", onResize);
    }, [])

    return(
        <>
        <header className="navbar">
            <div className="nav-inner">
                <Link to={"/"} className="nav-logo">ONE<span id="logo">MCN</span></Link>

                <button
                className="hamburger"
                aria-label="Toggle navigation"
                aria-expanded={open}
                onClick={()=>setOpen(s => !s)}
                >
                    <span className="hamburger-icon">{open ? "✕" : "☰"}</span>
                </button>

                <nav className={`nav-links ${open? "active" : ""} `} aria-label="Main navigation">
                    <Link to="/" onClick={()=> setOpen(false)}>Home</Link>
                    <Link to="/about" onClick={()=> setOpen(false)}>About</Link>
                    <Link to="/influencers" onClick={()=> setOpen(false)}>Influencers</Link>
                    <Link to="/services" onClick={()=> setOpen(false)}>Services</Link>
                    <Link to="/case-studies" onClick={() => setOpen(false)}>Case Studies</Link>
                    <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

                    <button
                    className="dark-toggle"
                    onClick={()=> {setOpen(false); onToggleDark(); }}
                    aria-pressed={dark}
                    >
                        {dark? "Light" : "Dark"}
                    </button>

                </nav>
            </div>
        </header>
        </>
    )
}
