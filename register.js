import React, { useState } from "react";
import API from "../api";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/register", form);
    alert("Registered Successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input placeholder="Username" 
        onChange={(e) => setForm({...form, username:e.target.value})} />
      <input placeholder="Email"
        onChange={(e) => setForm({...form, email:e.target.value})} />
      <input type="password" placeholder="Password"
        onChange={(e) => setForm({...form, password:e.target.value})} />
      <button>Register</button>
    </form>
  );
}

export default Register;