"use client";

import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    alert(
      `Email: ${email}
Phone: ${phone}
Comment: ${comment}`
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Contact Us</h1>
      <h2>User Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Phone Number</label>
          <br />
          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Comment</label>
          <br />
          <textarea
            placeholder="Enter Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <br />

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}