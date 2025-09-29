import { Facebook, Twitter, Github, Linkedin, Instagram } from "lucide-react";

export default function Footer({dark}) {
    return (
        <>
            <footer className="footer">
                <div className="footer-container">

                    {/* logo */}
                    <div className="footer-logo">
                        <h2>ONE <span>MCN</span></h2>
                        <p>Empowering Creators, Growing Brands</p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h3>Quick-links</h3>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#services">Services</a></li>
                            <li><a href="#portfolio">Portfolio</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}

                    <div className="footer-contact">
                        <h3>Contact</h3>
                        <p>Email: support@onemcn.com</p>
                        <p>Phone: +91 88854 88854</p>
                        <p>Pune, India</p>
                    </div>

                    <div className="footer-socials">
                        <h3>Follow Us</h3>
                        <a href="#"><Facebook size={30}/></a>
                        <a href="#"><Twitter/></a>
                        <a href="#"><Instagram/></a>
                        <a href="#"><Linkedin/></a>
                    </div>

                    {/* Bootom line */}

                    <div className="footer-bottom">
                        <p>© 2025 ONE MCN. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}