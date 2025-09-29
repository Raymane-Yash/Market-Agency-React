import { useState } from "react";
import "./WorkWithUsForm.css";

export default function WorkWithUsForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "Influencer",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! We'll get back to you soon.");
    setFormData({ name: "", email: "", type: "Influencer", message: "" });
    // Later: connect to EmailJS or backend
  };

  return (
    <section className="work-with-us-form">
      <h2 className="highlight">Work With Us</h2>
      <p>Fill out the form below and let’s start growing together.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="Influencer">Influencer</option>
          <option value="Brand">Brand</option>
        </select>

        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}
