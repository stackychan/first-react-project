import React from "react";
import "./App.css";
import { useState } from "react";
import QuestionCard from "./QuestionCard.jsx";

function App() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div>
      <button onClick={() => setActiveId(1)}>Show React Answer</button>

      <button onClick={() => setActiveId(2)}>Show JavaScript Answer</button>

      <button onClick={() => setActiveId(null)}>Hide all answers</button>

      <QuestionCard
        id={1}
        isVisible={activeId === 1}
        subject="React"
        question="What are props?"
      >
        <p>Props are inputs passed to a component.</p>
      </QuestionCard>

      <QuestionCard
        id={2}
        isVisible={activeId === 2}
        subject="JavaScript"
        question="What is a closure?"
      >
        <p>
          A closure allows a function to retain access to its surrounding scope.
        </p>
      </QuestionCard>
    </div>
  );
}

export default App;
