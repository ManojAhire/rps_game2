import { useState } from 'react';

function App() {
  // State for scores
  const [computerScore, setComputerScore] = useState(0);
  const [userScore, setUserScore] = useState(0);
  
  // Emojis for each move
  const emojiData = {
    "Rock": "🪨",
    "Paper": "📄",
    "Scissors": "✂️"
  };

  // Function to get computer's random move
  function getComputerMove() {
    const randomNumber = Math.random();
    
    if (randomNumber <= 0.33) {
      return "Rock";
    } else if (randomNumber <= 0.66) {
      return "Paper";
    } else {
      return "Scissors";
    }
  }

  // Function to handle when user clicks a button
  function handleClick(userMove) {
    // Get computer's move
    const computerMove = getComputerMove();
    
    // Check who wins this round
    if (userMove === "Rock" && computerMove === "Scissors") {
      setUserScore(userScore + 1);
    } else if (userMove === "Paper" && computerMove === "Rock") {
      setUserScore(userScore + 1);
    } else if (userMove === "Scissors" && computerMove === "Paper") {
      setUserScore(userScore + 1);
    } else if (userMove !== computerMove) {
      setComputerScore(computerScore + 1);
    }
  }
  // till this 
  const [limit, setLimit] = useState(3);
  const [limitInput, setLimitInput] = useState(3);
  
  const [history, setHistory] = useState([]);
  const [clicks, setClicks] = useState(0);

  // Check if game is over
  const gameOver = userScore >= limit || computerScore >= limit;

  const play = (userMove) => {
    // If game is already over, don't allow more plays
    if (gameOver) {
      return;
    }

    // 1. Computer chooses a random move
    const moves = ['🪨', '📄', '✂️'];
    const randomIndex = Math.floor(Math.random() * 3);
    const computerMove = moves[randomIndex];

    // 2. Decide who won this round
    let newUserScore = userScore;
    let newComputerScore = computerScore;

    if (userMove === '🪨' && computerMove === '✂️') {
      newUserScore++;
    } else if (userMove === '📄' && computerMove === '🪨') {
      newUserScore++;
    } else if (userMove === '✂️' && computerMove === '📄') {
      newUserScore++;
    } else if (userMove !== computerMove) {
      newComputerScore++; // Computer wins
    }

    // 3. Update the scores
    setUserScore(newUserScore);
    setComputerScore(newComputerScore);

    // 4. Save move to history and reset clicks
    const pastMoves = [...history, { cMove: computerMove, uMove: userMove }];
    setHistory(pastMoves);
    setClicks(0);

    // 5. Check if someone won the game
    if (newUserScore >= limit) {
      alert("You won! " + newUserScore + " rounds!");
    } else if (newComputerScore >= limit) {
      alert("Computer won! " + newComputerScore + " rounds!");
    }
  };

  const resetGame = () => {
    setUserScore(0);
    setComputerScore(0);
    setHistory([]);
    setClicks(0);
  };

  const showHistory = () => {
    setClicks(clicks + 1);
  };

  // 6. Figure out what past move to show based on history clicks
  let moveToShow = { cMove: '', uMove: '' };

  if (history.length > 0) {
    let indexToView = history.length - 1 - clicks;
    
    if (indexToView < 0) {
      indexToView = 0; // Prevent going further back than the first game
    }
    
    moveToShow = history[indexToView];
  }

  return (
    <div>
      <h3>Rock Paper Scissors Game</h3>
      
      <h2>Score: Computer {computerScore} - You {userScore}</h2>
      <h3>First to {limit} wins!</h3>
      
      {history.length > 0 && (
        <div>
          <p>Last move: {moveToShow.cMove} : {moveToShow.uMove}</p>
        </div>
      )}

      {gameOver && (
        <div>
          <h2>{userScore >= limit ? "🎉 You Won!" : "Computer Won!"}</h2>
          <button onClick={resetGame}>Play Again</button>
        </div>
      )}

      {!gameOver && (
        <div>
          <p>Pick your move:</p>
          <button onClick={() => play('🪨')}>🪨 Rock</button>
          <button onClick={() => play('📄')}>📄 Paper</button>
          <button onClick={() => play('✂️')}>✂️ Scissors</button>
        </div>
      )}

      <br />
      
      <div>
        <button onClick={showHistory}>Show History</button>
      </div>

      <br />

      <div>
        <p>Set winning rounds:</p>
        <input 
          type="number" 
          value={limitInput} 
          onChange={(e) => setLimitInput(Number(e.target.value))} 
        />
        <button onClick={() => {
          setLimit(limitInput);
          resetGame();
        }}>Set Rounds</button>
      </div>
    </div>
  );
}

export default App;
