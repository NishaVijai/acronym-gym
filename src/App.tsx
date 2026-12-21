import { useEffect, useRef, useState } from "react";
import { deck } from "./data/deck";
import { buildRound } from "./game";
import type { Question } from "./game";
import type { Card } from "./types";

const ROUND_SIZE = 10;
type Phase = "start" | "playing" | "done";

export default function App() {
  const [phase, setPhase] = useState<Phase>("start");
  const [round, setRound] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Card[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const question = round[index];
  const answered = selected !== null;
  const isLast = index === round.length - 1;

  // Move focus to the new heading whenever the screen or question changes
  useEffect(() => {
    headingRef.current?.focus();
  }, [phase, index]);

  function startRound() {
    setRound(buildRound(deck, ROUND_SIZE));
    setIndex(0);
    setSelected(null);
    setShowHint(false);
    setScore(0);
    setMissed([]);
    setPhase("playing");
  }

  function choose(option: string) {
    if (answered) return;
    setSelected(option);
    if (option === question.card.full) {
      setScore((s) => s + 1);
    } else {
      setMissed((m) => [...m, question.card]);
    }
  }

  function next() {
    if (isLast) {
      setPhase("done");
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  }

  if (phase === "start") {
    return (
      <main>
        <h1 ref={headingRef} tabIndex={-1}>
          Acronym Gym
        </h1>
        <p>
          Train your memory for tech abbreviations. Each round has{" "}
          {Math.min(ROUND_SIZE, deck.length)} questions. Pick what each
          abbreviation stands for.
        </p>
        <button type="button" className="btn" onClick={startRound}>
          Start a round
        </button>
      </main>
    );
  }

  if (phase === "done") {
    return (
      <main>
        <h1 ref={headingRef} tabIndex={-1}>
          Round complete
        </h1>
        <p className="score">
          You got {score} out of {round.length}.
        </p>
        {missed.length > 0 && (
          <section>
            <h2>Worth another look</h2>
            <ul className="missed">
              {missed.map((card) => (
                <li key={card.id}>
                  <strong>{card.abbr}</strong>: {card.full}
                </li>
              ))}
            </ul>
          </section>
        )}
        <button type="button" className="btn" onClick={startRound}>
          Play again
        </button>
      </main>
    );
  }

  const correct = selected === question.card.full;

  return (
    <main>
      <p className="meta">
        Question {index + 1} of {round.length} · Score {score}
      </p>
      <h1 ref={headingRef} tabIndex={-1} className="question">
        What does <span className="abbr">{question.card.abbr}</span> stand for?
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
      {showHint && <p className="hint">{question.card.hint}</p>}

      <ul className="options">
        {question.options.map((option) => {
          const isCorrect = option === question.card.full;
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
                onClick={() => choose(option)}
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

      <div role="status" className="feedback">
        {answered && (
          <>
            <p>
              <strong>
                {correct
                  ? "Correct."
                  : `Not quite. It stands for ${question.card.full}.`}
              </strong>
            </p>
            <p>{question.card.explanation}</p>
            <p>
              <a href={question.card.source.url} target="_blank" rel="noreferrer">
                Source: {question.card.source.name}
              </a>
            </p>
          </>
        )}
      </div>

      {answered && (
        <button type="button" className="btn" onClick={next}>
          {isLast ? "See results" : "Next question"}
        </button>
      )}
    </main>
  );
}