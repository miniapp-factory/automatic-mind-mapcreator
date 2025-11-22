"use client";

import { useState } from "react";

export function ConceptMap() {
  const [topic, setTopic] = useState("");

  const handleGenerate = () => {
    // Placeholder: In a real app, you would call an API or generate a concept map here.
    console.log(`Generating concept map for: ${topic}`);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 bg-background rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Concept Map Generator</h2>
      <input
        type="text"
        placeholder="Enter a topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleGenerate}
        className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
      >
        Generate
      </button>
    </div>
  );
}
