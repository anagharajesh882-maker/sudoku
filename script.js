const boardElement = document.getElementById('sudoku-board');
const checkButton = document.getElementById('check-solution');

// Create the 9x9 grid
for (let i = 0; i < 81; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');

    const row = Math.floor(i / 9);
    const col = i % 9;

    if (row === 2 || row === 5) {
        cell.style.borderBottom = '2px solid black';
    }
    if (col === 2 || col === 5) {
        cell.style.borderRight = '2px solid black';
    }

    const input = document.createElement('input');
    input.setAttribute('type', 'text');
    input.setAttribute('maxlength', '1');

    input.addEventListener('input', (e) => {
        let value = e.target.value;
        if (!/^[1-9]$/.test(value)) {
            e.target.value = '';
        }
    });

    cell.appendChild(input);
    boardElement.appendChild(cell);
}

checkButton.addEventListener('click', () => {
    // For now, this button doesn't do anything.
    // A full implementation would check the Sudoku rules.
    alert('Solution checking not implemented yet!');
});