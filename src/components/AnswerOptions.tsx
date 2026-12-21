type Props = {
  options: string[];
  correctAnswer: string;
  selected: string | null;
  onChoose: (option: string) => void;
};

export function AnswerOptions({
  options,
  correctAnswer,
  selected,
  onChoose,
}: Props) {
  const answered = selected !== null;

  return (
    <ul className="options">
      {options.map((option) => {
        const isCorrect = option === correctAnswer;
        const isChosen = option === selected;
        let state = "";
        if (answered && isCorrect) state = "correct";
        else if (answered && isChosen) state = "wrong";

        return (
          <li key={option}>
            <button
              type="button"
              className={`option ${state}`}
              aria-disabled={answered}
              onClick={() => onChoose(option)}
            >
              {answered && isCorrect && <span aria-hidden="true">✓ </span>}
              {answered && isChosen && !isCorrect && (
                <span aria-hidden="true">✗ </span>
              )}
              {option}
              {answered && isCorrect && (
                <span className="sr-only"> (correct answer)</span>
              )}
              {answered && isChosen && !isCorrect && (
                <span className="sr-only"> (your answer, incorrect)</span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}