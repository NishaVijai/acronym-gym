import { useEffect, useRef } from "react";

// Moves keyboard and screen reader focus to the heading when a screen appears.
export function useFocusHeading() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return ref;
}