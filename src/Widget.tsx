import React, { useState } from "react";

const Widget: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        position: "fixed",
        bottom: "20px",
        right: "20px",
      }}
    >
      {open ? (
        <div
          style={{
            width: 300,
            height: 400,
            background: "white",
            border: "1px solid #ccc",
            borderRadius: 10,
            padding: 10,
          }}
        >
          <h3>Booking Chat</h3>
          <textarea
            style={{ width: "100%", height: "70%" }}
            placeholder="Type here...."
          />
          <button style={{ marginTop: 10 }} onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          style={{
            background: "#0070f3",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: 50,
            cursor: "pointer",
          }}
        >
          💬 Chat
        </button>
      )}
    </div>
  );
};

export default Widget;
