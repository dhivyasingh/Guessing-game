let randomNumber = Math.floor(Math.random() * 100) + 1;
  let lives = 10;

  function checkGuess() {
    const guess = parseInt(document.getElementById('guessInput').value);
    const result = document.getElementById('result');
    const livesText = document.getElementById('lives');

    if (isNaN(guess) || guess < 1 || guess > 100) {
      result.textContent = "Enter a valid number between 1 and 100.";
      return;
    }

    lives--;
    livesText.textContent = `Lives Left: ${lives}`; 

    if (guess === randomNumber) {
      result.textContent = "Correct! You guessed the number!";
      endGame(true);
    } else if (lives === 0) {
      result.textContent = `Game Over! The number was ${randomNumber}`;
      endGame(false);
    } else {
      result.textContent = guess < randomNumber ? "Too low! Try higher." : "Too high! Try lower.";
    }
  }

  function endGame(won) {
    document.getElementById('submitBtn').disabled = true;
    document.getElementById('guessInput').disabled = true;
    document.getElementById('playAgainBtn').style.display = 'inline-block';
  }

  function resetGame() { 
    
    randomNumber = Math.floor(Math.random() * 100) + 1;
    lives = 10;
    document.getElementById('guessInput').value = '';
    document.getElementById('guessInput').disabled = false;
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('result').textContent = '';
    document.getElementById('lives').textContent = 'Lives Left: 10';
    document.getElementById('playAgainBtn').style.display = 'none';
  }