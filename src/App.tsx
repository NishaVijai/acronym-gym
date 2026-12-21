import { QuestionScreen } from "./components/QuestionScreen";
import { ResultsScreen } from "./components/ResultsScreen";
import { StartScreen } from "./components/StartScreen";
import { useGame } from "./game/useGame";

export default function App() {
  const game = useGame();

  if (game.phase === "start") {
    return <StartScreen onStart={game.startRound} />;
  }

  if (game.phase === "done") {
    return (
      <ResultsScreen
        score={game.score}
        total={game.total}
        missed={game.missed}
        onPlayAgain={game.startRound}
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
      onAnswer={game.recordAnswer}
      onNext={game.next}
    />
  );
}