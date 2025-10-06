const mainPanel = document.querySelector('.main-panel');
const secondaryPanel = document.querySelector('.secondary-panel');

const acBtn = document.querySelector('#AC');

acBtn.addEventListener('click', (event) => {
    mainPanel.textContent = '0';
    secondaryPanel.textContent = '';
});

const allNumBtn = document.querySelectorAll('.number');

allNumBtn.forEach((numBtn) => {
    numBtn.addEventListener('click', (event) => {
        if (mainPanel.textContent === '0') {
            mainPanel.textContent = '';
        }

        if (mainPanel.innerText.length < 10) {
            if (numBtn.innerText )
            mainPanel.innerText += numBtn.innerText;
        }

    });
});
