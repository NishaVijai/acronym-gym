import { useFocusHeading } from "../hooks/useFocusHeading";
import type { Card } from "../types/card";

type Props = {
  score: number;
  total: number;
  missed: Card[];
  onPlayAgain: () => void;
};

export function ResultsScreen({ score, total, missed, onPlayAgain }: Props) {
  const headingRef = useFocusHeading();

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Round complete
      </h1>
      <p className="score">
        You got {score} out of {total}.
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
      <button type="button" className="btn" onClick={onPlayAgain}>
        Play again
      </button>
    </main>
  );
}