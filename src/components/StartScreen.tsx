import { ROUND_SIZE } from "../game/constants";
import { useFocusHeading } from "../hooks/useFocusHeading";
import { useStats } from "../hooks/useStats";
import { resetProgress } from "../storage/progress";
import { HowItWorks } from "./HowItWorks";

type Props = {
  resumeInfo: { index: number; total: number } | null;
  onStart: () => void;
  onResume: () => void;
};

export function StartScreen({ resumeInfo, onStart, onResume }: Props) {
  const headingRef = useFocusHeading();
  const { stats, refresh } = useStats();

  async function handleReset() {
    if (!window.confirm("Reset all saved progress? This can't be undone.")) return;
    await resetProgress();
    await refresh();
  }

  return (
    <main>
      <h1 ref={headingRef} tabIndex={-1}>
        Acronym Gym
      </h1>
      <p>
        Train your memory for tech abbreviations. Each round has {ROUND_SIZE}{" "}
        questions. Pick what each abbreviation stands for.
      </p>

      <div className="actions">
        {resumeInfo ? (
          <>
            <button type="button" className="btn" onClick={onResume}>
              Continue round (question {resumeInfo.index + 1} of {resumeInfo.total})
            </button>
            <button type="button" className="btn secondary" onClick={onStart}>
              Start a new round
            </button>
          </>
        ) : (
          <button type="button" className="btn" onClick={onStart}>
            Start a round
          </button>
        )}
      </div>

      <section className="stats" aria-labelledby="progress-heading">
        <h2 id="progress-heading">Your progress</h2>
        {stats && (
          <>
            <dl>
              <div>
                <dt>Cards seen</dt>
                <dd>
                  {stats.seen} of {stats.total}
                </dd>
              </div>
              <div>
                <dt>
                  Mastered
                  <span className="stat-note">Answered correctly 4 times in a row</span>
                </dt>
                <dd>
                  {stats.mastered} of {stats.total}
                </dd>
              </div>
              <div>
                <dt>Best round</dt>
                <dd>
                  {stats.bestPercent === null
                    ? "No rounds yet"
                    : `${stats.bestPercent}%`}
                </dd>
              </div>
            </dl>
            {stats.seen > 0 && (
              <button type="button" className="btn secondary" onClick={handleReset}>
                Reset progress
              </button>
            )}
          </>
        )}
      </section>

      <HowItWorks />
    </main>
  );
}