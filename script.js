const intervalInput = document.getElementById('intervalInput');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const tableContainer = document.getElementById('tableContainer');

let timerId = null;
let rowCount = 0;
let tbody = null;

const categories = ["Liam", "Olivia", "Noah", "Emma", "Oliver", "Charlotte",
    "James", "Amelia", "Elijah", "Sophia", "William", "Isabella",
    "Henry", "Ava", "Lucas", "Mia", "Benjamin", "Evelyn",
    "Theodore", "Harper"];

function initTable() {
    tableContainer.innerHTML = '';
    const table = document.createElement('table');

    const thead = document.createElement('thead');
    thead.innerHTML = `
                <tr>
                    <th>№</th>
                    <th>Категорія</th>
                    <th>Значення</th>
                    <th>Час генерації</th>
                </tr>
            `;

    tbody = document.createElement('tbody');

    table.appendChild(thead);
    table.appendChild(tbody);
    tableContainer.appendChild(table);
    rowCount = 0;
}

function addRandomRow() {
    rowCount++;
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomValue = (Math.random() * 1000).toFixed(2);
    const currentTime = new Date().toLocaleTimeString('uk-UA');

    const tr = document.createElement('tr');
    tr.innerHTML = `
                <td>${rowCount}</td>
                <td>${randomCategory}${Math.floor(10 + Math.random() * 90)}</td>
                <td>${randomValue}</td>
                <td>${currentTime}</td>
            `;

    tbody.appendChild(tr);
}

startBtn.addEventListener('click', () => {
    const interval = parseInt(intervalInput.value, 10);

    if (isNaN(interval) || interval < 100) {
        alert('Введіть коректний інтервал (мінімум 100 мс).');
        return;
    }

    if (!tbody) {
        initTable();
        addRandomRow();
    }

    startBtn.disabled = true;
    intervalInput.disabled = true;
    stopBtn.disabled = false;

    timerId = setInterval(addRandomRow, interval);
});

stopBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;

    startBtn.disabled = false;
    intervalInput.disabled = false;
    stopBtn.disabled = true;
    startBtn.textContent = 'Продовжити';
});