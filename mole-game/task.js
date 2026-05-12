const dead = document.getElementById('dead');
const lost = document.getElementById('lost');
let killedMoles = 0;  // Убитые кроты
let missedMoles = 0;  // Промахи
let playing = true;   // Флаг активности игры

function updateDisplay() { // Функция обновления экрана
  dead.textContent = killedMoles;
  lost.textContent = missedMoles;
}

function checkGameEnd() { // Функция проверки завершения игры
  if (killedMoles >= 10) {
    updateDisplay(); // Сначала показываем 10 на экране
    setTimeout(() => {
      alert('Победа!');
      resetGame();
    }, 100); // Даём браузеру время обновить экран
    return true;
  }
  if (missedMoles >= 5) {
    updateDisplay(); // Показываем актуальное количество промахов
    setTimeout(() => {
      alert('Вы проиграли!');
      resetGame();
    }, 100);
    return true;
  }
  return false;
}

function resetGame() { // Функция сброса игры
  killedMoles = 0;
  missedMoles = 0;
  playing = false;
}

for (let i = 1; i <= 9; i++) {
  const hole = document.getElementById(`hole${i}`);
  hole.onclick = () => {
    if (!playing) return;

    if (hole.classList.contains('hole_has-mole')) {
      killedMoles++;
    } else {
      missedMoles++;
    }

    updateDisplay();  // Обновляем экран
    checkGameEnd();   // Проверяем завершение игры
  };
}
