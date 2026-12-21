import type { Card } from "../types/card";

type Props = { card: Card; selected: string | null };

export function AnswerFeedback({ card, selected }: Props) {
  const correct = selected === card.full;

  return (
    <div role="status" className="feedback">
      {selected !== null && (
        <>
          <p>
            <strong>
              {correct ? "Correct." : `Not quite. It stands for ${card.full}.`}
            </strong>
          </p>
          <p>{card.explanation}</p>
          <p>
            <a href={card.source.url} target="_blank" rel="noreferrer">
              Source: {card.source.name}
            </a>
          </p>
        </>
      )}
    </div>
  );
}