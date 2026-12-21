import { useState } from "react";
import { deck } from "../data/deck";
import type { Card } from "../types/card";
import { ROUND_SIZE } from "./constants";
import { buildRound } from "./round";
import type { Question } from "./round";

export type Phase = "start" | "playing" | "done";

export function useGame() {
  const [phase, setPhase] = useState<Phase>("start");
  const [round, setRound] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Card[]>([]);

  const question: Question | undefined = round[index];
  const isLast = index === round.length - 1;

  function startRound() {
    setRound(buildRound(deck, ROUND_SIZE));
    setIndex(0);
    setScore(0);
    setMissed([]);
    setPhase("playing");
  }

  function recordAnswer(correct: boolean) {
    if (!question) return;
    if (correct) {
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
    }
  }

  return {
    phase,
    question,
    index,
    total: round.length,
    isLast,
    score,
    missed,
    startRound,
    recordAnswer,
    next,
  };
}