import React from "react";
import "./App.css";
import QuestionCard from "./QuestionCard.jsx";

function App() {
  return (
    <div>
      <QuestionCard subject="React" question="What are props?">
        <p>Props are inputs passed to a component.</p>
      </QuestionCard>

      <QuestionCard subject="JavaScript" question="What is a closure?">
        <p>
          A closure allows a function to retain access to its surrounding scope.
        </p>
      </QuestionCard>
    </div>
  );
}

export default App;
