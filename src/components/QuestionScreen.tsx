import { useState } from "react";
import type { Question } from "../game/round";
import { useFocusHeading } from "../hooks/useFocusHeading";
import { AnswerFeedback } from "./AnswerFeedback";
import { AnswerOptions } from "./AnswerOptions";

type Props = {
  question: Question;
  index: number;
  total: number;
  score: number;
  isLast: boolean;
  onAnswer: (correct: boolean) => void;
  onNext: () => void;
};

export function QuestionScreen({
  question,
  index,
  total,
  score,
  isLast,
  onAnswer,
  onNext,
}: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const headingRef = useFocusHeading();
  const { card, options } = question;
  const answered = selected !== null;

  function choose(option: string) {
    if (answered) return;
    setSelected(option);
    onAnswer(option === card.full);
  }

    return (
    <main>
      <p className="meta">
        Question {index + 1} of {total} · Score {score}
      </p>
      <h1 ref={headingRef} tabIndex={-1} className="question">
        What does <span className="abbr">{card.abbr}</span> stand for?
      </h1>

      <p>
        <button
          type="button"
          className="btn secondary"
          onClick={() => setShowHint((h) => !h)}
          aria-expanded={showHint}
        >
          {showHint ? "Hide hint" : "Show hint"}
        </button>
      </p>
      <div className="hint-area" aria-live="polite">
        {showHint && <p className="hint">{card.hint}</p>}
      </div>

      <AnswerOptions
        options={options}
        correctAnswer={card.full}
        selected={selected}
        onChoose={choose}
      />

      <AnswerFeedback card={card} selected={selected} />

      {answered && (
        <button type="button" className="btn" onClick={onNext}>
          {isLast ? "See results" : "Next question"}
        </button>
      )}
    </main>
  );
}