import React from "react";
import { useState } from "react";

function QuestionCard({ subject, question, children }) {
  const [isVisible, setIsVisible] = useState(false);
  const [revisionCount, setRevisionCount] = useState(0);

  function showAnswer() {
    if (isVisible === false) {
      setIsVisible(true);
      setRevisionCount(revisionCount + 1);
    } else {
      setIsVisible(false);
    }
  }

  return (
    <div className="question-card">
      <h1>{subject}</h1>
      <p>{question}</p>
      {isVisible ? children : null}

      <p>Times Revised: {revisionCount}</p>

      <button onClick={showAnswer}>
        {isVisible ? "Hide Answer" : "Show Answer"}
      </button>
    </div>
  );
}

export default QuestionCard;
