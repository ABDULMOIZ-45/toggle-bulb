import { useState } from "react";
import bulbOff from "./assets/BulbOff.png";
import bulbOn from "./assets/bulbOn.png";

const BulbOnOff = () => {
  const [onOff, setOnOff] = useState(true);

  const toggleBulb = () => {
    setOnOff((prev) => !prev);
  };
                            // is me inline styling achi to nhi lag rahi but i use this for learning
  const wrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: onOff ? "#f0f0f0" : "#fcd04eff", // light glow yellow
    transition: "background-color 0.5s ease",
  };

  const bulbStyle = {
    width: "500px",
    height: "500px",
    transition: "all 0.4s ease-in-out",
    filter: onOff ? "none" : "drop-shadow(0 0 40px #ffeb3b)",
  };

  const buttonStyle = {
    marginTop: "25px",
    padding: "12px 30px",
    fontSize: "18px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: onOff ? "#ffc107" : "#f44336",
    color: "#fff",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    transition: "background-color 0.3s ease, transform 0.2s",
  };

  return (
    <div style={wrapperStyle}>
      <div style={{ textAlign: "center" }}>
        <img
          style={bulbStyle}
          src={onOff ? bulbOff : bulbOn}
          alt={onOff ? "Bulb Off" : "Bulb On"}
        />
        <br />
        <button
          onClick={toggleBulb}
          style={buttonStyle}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          {onOff ? "Turn ON" : "Turn OFF"}
        </button>
      </div>
    </div>
  );
};

export default BulbOnOff;
