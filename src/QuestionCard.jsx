function QuestionCard({ subject, question, children, id, isVisible }) {
  return (
    <div className="question-card">
      <h1>{subject}</h1>
      <p>{question}</p>
      {isVisible ? children : null}
    </div>
  );
}

export default QuestionCard;
