
import React, { useState } from "react";
export default function Assistant() {
  const [response, setResponse] = useState("");
  const handleAsk = async () => {
    const res = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location: "Gate A", crowdLevel: 90 })
    });
    const data = await res.json();
    setResponse(data.message);
  };
  return (
    <div>
      <button onClick={handleAsk} aria-label="Ask assistant">Ask Assistant</button>
      <p>{response}</p>
    </div>
  );
}
