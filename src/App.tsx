import { QuestionScreen } from "./components/QuestionScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { StartScreen } from "./components/StartScreen";
import { useGame } from "./game/useGame";

export default function App() {
  const game = useGame();

  if (game.phase === "loading") return null;

  if (game.phase === "start") {
    return (
      <StartScreen
        resumeInfo={game.resumeInfo}
        onStart={game.startRound}
        onResume={game.resumeRound}
      />
    );
  }

  if (game.phase === "done") {
    return (
      <ResultsScreen
        score={game.score}
        total={game.total}
        missed={game.missed}
        bestPercent={game.best?.percent ?? null}
        isNewBest={game.best?.isNewBest ?? false}
        onPlayAgain={game.startRound}
        onBackToStart={game.goToStart}
      />
    );
  }

  if (!game.question) return null;

  return (
    <QuestionScreen
      key={game.index}
      question={game.question}
      index={game.index}
      total={game.total}
      score={game.score}
      isLast={game.isLast}
      selected={game.selected}
      onChoose={game.choose}
      onNext={game.next}
    />
  );
}