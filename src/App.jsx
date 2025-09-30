import { useEffect, useRef, useState } from "react";
import Die from "./Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

/**
 * Challenge: Start a brand new React app!
 * - Create a separate App component
 * - Import and render the App component here
 * - In the App component, render a <main> element
 * - Style everything to look like the slide
 */
export default function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const buttonRef = useRef(null);
  //console.log(buttonRef);

  const { width, height } = useWindowSize();

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus();
    }
  }, [gameWon]);

  // if (
  //   dice.every((die) => die.isHeld) &&
  //   dice.every((die) => die.value === dice[0].value)
  // ) {
  //   console.log("Game won!");
  // }
  function generateAllNewDice() {
    console.log("Generate allNewDice was called!");
    //or 2nd method
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid(),
    }));
    //create new array [empty]
    // const newDice = [];
    // //loop 10 times
    // for (let i = 0; i < 10; i++) {
    //   const rand = Math.ceil(Math.random() * 6);
    //   newDice.push(rand);
    // }
    // //generate random number between 1-6
    // //push that number to the array
    // //return that array
    // return newDice;
  }
  //console.log(generateAllNewDice());

  function hold(id) {
    setDice((oldDice) => {
      return oldDice.map((die) => {
        return die.id == id ? { ...die, isHeld: !die.isHeld } : die;
      });
    });
    // console.log(id);
  }

  function rollDice() {
    if (!gameWon) {
      setDice((oldDice) =>
        oldDice.map((die) =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      );
    } else {
      setDice(generateAllNewDice());
    }
  }

  const diceElements = dice.map((dieObj) => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={hold}
      //hold={()=>hold(dieObj.id)}
      id={dieObj.id}
    />
  ));

  return (
    <main>
      {gameWon && <Confetti width={width} height={height} />}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>Congratulations! You won! Press"New Game" to start again!</p>
        )}
      </div>

      <h1 className="title">Tenzies</h1>
      <p>
        Roll until all dice are the same. Click each dice to freeze it at its
        current value between rolls.
      </p>
      <div className="dice-container">{diceElements}</div>
      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
