export function HowItWorks() {
  return (
    <details className="how-it-works">
      <summary>How progress works</summary>
      <p>
        Every card starts as new. Each time you answer a card correctly, it
        moves one step up a ladder of five levels. A wrong answer sends it back
        to the bottom.
      </p>
      <p>
        A card is <strong>mastered</strong> once you've answered it correctly
        four times in a row. Those answers can come from different rounds.
      </p>
      <ul>
        <li>Cards you miss show up more often, so you practice where you need it.</li>
        <li>Cards you know well show up less often.</li>
        <li>After each round, you'll see a list of the cards you missed, with their full names.</li>
      </ul>
      <p>
        The mastered count can also go down. If you get a mastered card wrong,
        it starts climbing again from the bottom.
      </p>
    </details>
  );
}