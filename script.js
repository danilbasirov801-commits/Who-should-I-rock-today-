// ----- СПИСОК ИГР (можешь менять, добавлять, удалять) -----
const games = [
    "КИБЕРПАНК 2077",
    "ВЕДЬМАК 3",
    "STARDEW VALLEY",
    "ELDEN RING",
    "HADES",
    "DISCO ELYSIUM",
    "PORTAL 2",
    "MINECRAFT",
    "FACTORIO",
    "HALF-LIFE 2",
    "SKYRIM",
    "FALLOUT: NEW VEGAS",
    "DOOM (2016)",
    "SUBNAUTICA",
    "DEATH STRANDING",
    "DARK SOULS III",
    "Assassin's Creed"
];

// ----- ЭЛЕМЕНТЫ СТРАНИЦЫ -----
const gameDisplay = document.getElementById('gameDisplay');
const spinBtn = document.getElementById('spinBtn');
const gameList = document.getElementById('gameList');

// ----- ОТРИСОВКА ВСЕХ ИГР В СПИСКЕ (просто для информации) -----
function renderGameList() {
    gameList.innerHTML = '';
    games.forEach(game => {
        const li = document.createElement('li');
        li.textContent = game;
        gameList.appendChild(li);
    });
}
renderGameList();

// ----- ПЕРЕМЕННЫЕ ДЛЯ РУЛЕТКИ -----
let intervalId = null;
let isSpinning = false;

// ----- ОСНОВНАЯ ФУНКЦИЯ "КРУТИТЬ" -----
function spin() {
    // Защита от повторного нажатия во время прокрутки
    if (isSpinning) return;
    isSpinning = true;
    spinBtn.classList.add('disabled');
    gameDisplay.classList.add('spinning');

    // Если уже был интервал — очищаем
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }

    // Количество смен (примерно 2 секунды, смена каждые 50 мс)
    const totalSteps = 40;
    let step = 0;

    // Запускаем интервал
    intervalId = setInterval(() => {
        // Выбираем случайную игру и показываем
        const randomIndex = Math.floor(Math.random() * games.length);
        gameDisplay.textContent = games[randomIndex];
        step++;

        // Когда сделали нужное количество шагов — останавливаемся
        if (step >= totalSteps) {
            clearInterval(intervalId);
            intervalId = null;

            // Фиксируем окончательный выбор (ещё раз случайно, но уже окончательно)
            const finalIndex = Math.floor(Math.random() * games.length);
            gameDisplay.textContent = games[finalIndex];
            
            // Убираем анимацию моргания и разблокируем кнопку
            gameDisplay.classList.remove('spinning');
            spinBtn.classList.remove('disabled');
            isSpinning = false;
        }
    }, 50); // 50 мс между сменами
}

// ----- ПРИВЯЗЫВАЕМ ОБРАБОТЧИК КНОПКИ -----
spinBtn.addEventListener('click', spin);

// ----- (ОПЦИОНАЛЬНО) ПЕРВОНАЧАЛЬНО ПОКАЗЫВАЕМ СЛУЧАЙНУЮ ИГРУ -----
window.addEventListener('load', () => {
    const initial = Math.floor(Math.random() * games.length);
    gameDisplay.textContent = games[initial];
});