import { useEffect, useState } from "react";
import { deck } from "../data/deck";
import { loadProgress, saveAnswer, saveBestPercent } from "../storage/progress";
import { clearSession, loadSession, saveSession } from "../storage/session";
import type { Card } from "../types/card";
import { ROUND_SIZE } from "./constants";
import { buildRound } from "./round";
import type { Question } from "./round";
import { restoreRound, toSavedSession } from "./session";
import type { RoundState } from "./session";

export type Phase = "loading" | "start" | "playing" | "done";
type Best = { percent: number; isNewBest: boolean };

export function useGame() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [round, setRound] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<Card[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [best, setBest] = useState<Best | null>(null);
  const [resumable, setResumable] = useState<RoundState | null>(null);

  const question: Question | undefined = round[index];
  const isLast = index === round.length - 1;

  // On first load, check whether a round was left unfinished
  useEffect(() => {
    let cancelled = false;
    loadSession().then((saved) => {
      if (cancelled) return;
      setResumable(restoreRound(saved, deck));
      setPhase("start");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Keep the saved round up to date while playing, and clear it when finished
  useEffect(() => {
    if (phase === "playing") {
      void saveSession(toSavedSession({ round, index, score, missed, selected }));
    } else if (phase === "done") {
      void clearSession();
    }
  }, [phase, round, index, score, missed, selected]);

  function applyRound(state: RoundState) {
    setRound(state.round);
    setIndex(state.index);
    setScore(state.score);
    setMissed(state.missed);
    setSelected(state.selected);
    setBest(null);
    setResumable(null);
    setPhase("playing");
  }

  async function startRound() {
    const progress = await loadProgress();
    applyRound({
      round: buildRound(deck, ROUND_SIZE, progress),
      index: 0,
      score: 0,
      missed: [],
      selected: null,
    });
  }

  function resumeRound() {
    if (resumable) applyRound(resumable);
  }

  function choose(option: string) {
    if (!question || selected !== null) return;
    const correct = option === question.card.full;
    setSelected(option);
    if (correct) {
      setScore((s) => s + 1);
    } else {
      setMissed((m) => [...m, question.card]);
    }
    void saveAnswer(question.card.id, correct);
  }

  async function next() {
    if (!isLast) {
      setIndex((i) => i + 1);
      setSelected(null);
      return;
    }
    const percent = Math.round((score / round.length) * 100);
    const result = await saveBestPercent(percent);
    setBest({ percent: result.best, isNewBest: result.isNewBest });
    setPhase("done");
  }

  function goToStart() {
    setPhase("start");
  }

  const resumeInfo = resumable
    ? { index: resumable.index, total: resumable.round.length }
    : null;

  return {
    phase,
    question,
    index,
    total: round.length,
    isLast,
    score,
    missed,
    selected,
    best,
    resumeInfo,
    startRound,
    resumeRound,
    choose,
    next,
    goToStart,
  };
}