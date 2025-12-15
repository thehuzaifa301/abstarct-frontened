import React, { useState } from "react";
import axios from "axios";

const Order = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await axios.post(
        "https://abstarct-backened.vercel.app/api/sentorder",
        { name, email, message }
      );

      setStatus("✅ Order sent successfully!");

      // reset form
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      setStatus("❌ Failed to send order. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-black p-10 ">
      <div className="w-auto h-auto border-2 m-auto rounded-2xl border-amber-50 p-10">
        <form onSubmit={handleSubmit}>
          
          <input
            type="text"
            placeholder="Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="m-2 p-2 rounded-lg border-2 border-blue-400 bg-white"
          />

          <br />

          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="m-2 p-2 rounded-lg border-2 border-blue-400 bg-white"
          />

          <br />

          <textarea
            rows={5}
            placeholder="Message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="m-2 p-2 rounded-lg border-2 sm:w-1/2 border-blue-400 bg-white"
          />

          <br />

          <button
            type="submit"
            disabled={loading}
            className={`m-2 p-2 rounded-lg border-2 font-bold 
              ${loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-400 hover:bg-black hover:text-white"}
            `}
          >
            {loading ? "Sending..." : "Submit"}
          </button>

          {status && (
            <p className="text-white mt-2 font-semibold">{status}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Order;
