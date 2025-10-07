const mainPanel = document.querySelector('.main-panel');
const secondaryPanel = document.querySelector('.secondary-panel');
let lastBtn = '';

// AC button
const acBtn = document.querySelector('#AC');

acBtn.addEventListener('click', () => {
    mainPanel.textContent = '0';
    secondaryPanel.textContent = '';
    lastBtn = '';
});

// CE button
const ceBtn = document.querySelector('#CE');

ceBtn.addEventListener('click', () => {
    mainPanel.textContent = mainPanel.textContent.slice(0, -1);
    if (mainPanel.textContent === '') {
        mainPanel.textContent = '0';
    }
});

// sign button
const signBtn = document.querySelector('#sign');

signBtn.addEventListener('click', (event) => {
    if (mainPanel.textContent[0] !== '-') {
        mainPanel.textContent = '-' + mainPanel.textContent;
    }
    else {
        mainPanel.textContent = mainPanel.textContent.slice(1);
    }
});

// Number buttons
const numButtons = document.querySelectorAll('.number');

numButtons.forEach((numBtn) => {
    numBtn.addEventListener('click', (event) => {
        let append = numBtn.textContent;
        if (mainPanel.textContent === '0' && append != '.') {
            mainPanel.textContent = '';
        }

        if (numBtn.textContent === '.' && mainPanel.textContent.includes('.')) {
            append = '';
        }

        if (mainPanel.textContent.length < 10) {
            mainPanel.textContent+= append;
        }

        if (lastBtn === 'op') {
            lastBtn = 'num';
            mainPanel.textContent = append;

        }
    });
});

// Operators button

const opButtons = document.querySelectorAll('.op');

opButtons.forEach((opBtn) => {
    opBtn.addEventListener('click', () => {
        if (lastBtn === 'op') {
            secondaryPanel.textContent = secondaryPanel.textContent.slice(0, -1);
        }
        else {
            if (lastBtn === 'equ') {
                secondaryPanel.textContent = '';
            }
            secondaryPanel.textContent += mainPanel.textContent;

            if (lastBtn === 'num') {
                secondaryPanel.textContent = String(eval(secondaryPanel.textContent));
            }
        }
        secondaryPanel.textContent += opBtn.textContent;
        lastBtn = 'op';
    })
})

// Equal button
const equalBtn = document.querySelector('#equal');
equalBtn.addEventListener('click', () => {
    if (lastBtn === 'num') {
        secondaryPanel.textContent += mainPanel.textContent;
        secondaryPanel.textContent = String(eval(secondaryPanel.textContent));
        mainPanel.textContent = secondaryPanel.textContent;
        lastBtn = 'equ';
    }
});

// ?
function getRandomColor() {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

const mysteriousBtn = document.querySelector('#mysterious');
mysteriousBtn.addEventListener('click', () => {

    const allElements= document.querySelectorAll('*');
    allElements.forEach((element) => {
        element.style.backgroundColor = getRandomColor();
        element.style.color = getRandomColor();
    });
})
