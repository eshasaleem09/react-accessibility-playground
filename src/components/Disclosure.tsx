import { useState } from "react";

export default function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ marginTop: "40px" }}>
      <button
        aria-expanded={isOpen}
        aria-controls="disclosure-content"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: "10px 20px",
        }}
      >
        {isOpen ? "Hide Details" : "Show Details"}
      </button>

      {isOpen && (
        <div
          id="disclosure-content"
          style={{
            marginTop: "15px",
            padding: "15px",
            border: "1px solid gray",
            borderRadius: "5px",
          }}
        >
          <p>
            This is an accessible disclosure component built from scratch using
            React and TypeScript.
          </p>
        </div>
      )}
    </div>
  );
}