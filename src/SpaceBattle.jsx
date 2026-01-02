import { useState } from "react";

function getRandomDamage(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function SpaceBattle({
  minDamage = 5,
  maxDamage = 20
}) {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [gameStatus, setGameStatus] = useState("playing"); 

  const fire = () => {
    if (gameStatus !== "playing") return;

    const playerDamage = getRandomDamage(minDamage, maxDamage);
    const enemyDamage = getRandomDamage(minDamage, maxDamage);

    const newPlayerHealth = Math.max(playerHealth - enemyDamage, 0);
    const newEnemyHealth = Math.max(enemyHealth - playerDamage, 0);

    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);

    if (newPlayerHealth === 0 && newEnemyHealth === 0) {
      setGameStatus("draw");
    } else if (newEnemyHealth === 0) {
      setGameStatus("win");
    } else if (newPlayerHealth === 0) {
      setGameStatus("lose");
    }
  };

  const restart = () => {
    setPlayerHealth(100);
    setEnemyHealth(100);
    setGameStatus("playing");
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1> Space Battle Simulator</h1>

      <p> Player Health: {playerHealth}</p>
      <p> Enemy Health: {enemyHealth}</p>

      {gameStatus === "playing" && (
        <button onClick={fire}>🔥 Fire</button>
      )}

      {gameStatus !== "playing" && (
        <>
          <h2>
            {gameStatus === "win" && " You Won the Battle!"}
            {gameStatus === "lose" && " You Were Defeated!"}
            {gameStatus === "draw" && " It's a Draw!"}
          </h2>
          <button onClick={restart}>🔁 Restart</button>
        </>
      )}
    </div>
  );
}
