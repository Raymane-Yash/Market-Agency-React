import React, {useState, useEffect} from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import "./index.css";
import Hero from "./Hero";
import Footer from "./Footer";
import Home from "./Home";
import About from "./About";
import Influencers from "./Influencers";
import Services from "./Services"
import CaseStudies from "./CaseStudies"
import Contact from "./Contact";
import PageNotFound from "./PageNotFound";
import WorkWithUs from "./WorkWithUs"

export default function App(){
  const [dark, setDark] = useState(false);
  useEffect(()=> {
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <>

          <Router basename="/Market-Agency-React"> {/*basename="/Market-Agency-React" */}
        <Navbar dark={dark} onToggleDark={() => setDark(s=>!s)} />
        <Routes>
          <Route path="/" element={<Home dark={dark} />}/>
          <Route path="/about" element={<About dark={dark}/>} />
          <Route path="/influencers" element={<Influencers/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/case-studies" element={<CaseStudies dark={dark}  />}/>
          <Route path="/contact" element={<Contact/>}/>
           <Route path="/work-with-us" element={<WorkWithUs />} />
          <Route path="*" element={<PageNotFound/>} />
        </Routes>
        <Footer dark={dark}></Footer>
      </Router>
    </>
  );
}
