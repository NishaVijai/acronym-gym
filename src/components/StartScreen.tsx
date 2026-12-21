import { ROUND_SIZE } from "../game/constants";
import { useFocusHeading } from "../hooks/useFocusHeading";

type Props = { onStart: () => void };

export function StartScreen({ onStart }: Props) {
  const headingRef = useFocusHeading();

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Acronym Gym
      </h1>
      <p>
        Train your memory for tech abbreviations. Each round has {ROUND_SIZE}{" "}
        questions. Pick what each abbreviation stands for.
      </p>
      <button type="button" className="btn" onClick={onStart}>
        Start a round
      </button>
    </main>
  );
}