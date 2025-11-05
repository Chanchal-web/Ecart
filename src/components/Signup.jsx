import React, { useState } from "react";
import './signup.css'

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User Data:", formData);
    alert("✅ Signed up successfully!");
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="signup-container">
      <form className="signup-form"
        onSubmit={handleSubmit}
       
      >
        <h2>Sign Up</h2>

        <input
          type="text"
          
          placeholder="Enter your name"
         
        />

        <input
          type="email"
          
          placeholder="Enter your email"
          
        />

        <input
          type="password"
        
          placeholder="Enter your password"
          
        />

        <button
          type="submit"
          
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}