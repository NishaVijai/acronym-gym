import { useFocusHeading } from "../hooks/useFocusHeading";
import type { Card } from "../types/card";

type Props = {
  score: number;
  total: number;
  missed: Card[];
  bestPercent: number | null;
  isNewBest: boolean;
  onPlayAgain: () => void;
  onBackToStart: () => void;
};

export function ResultsScreen({
  score,
  total,
  missed,
  bestPercent,
  isNewBest,
  onPlayAgain,
  onBackToStart,
}: Props) {
  const headingRef = useFocusHeading();

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Round complete
      </h1>
      <p className="score">
        You got {score} out of {total}.
      </p>
      {bestPercent !== null && (
        <p className="meta">
          {isNewBest ? "New best round! " : ""}Best round: {bestPercent}%
        </p>
      )}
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
      <div className="actions">
        <button type="button" className="btn" onClick={onPlayAgain}>
          Play again
        </button>
        <button type="button" className="btn secondary" onClick={onBackToStart}>
          Back to start
        </button>
      </div>
    </main>
  );
}