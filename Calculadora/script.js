// Selecionar o elemento do display
const display = document.getElementById('display');
let currentExpression = "";

function pressed(value) { 
    // CORREÇÃO 1: 'value' agora com 'v' minúsculo para corresponder ao parâmetro
    currentExpression += value; 
    updateDisplay();
}

function clearAll() {
    currentExpression = "";
    updateDisplay();
}

function backspace() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (currentExpression.trim() === "") return;

    try {
        let result = eval(currentExpression);
        
        if (result === Infinity || isNaN(result)) {
            // CORREÇÃO 2 (Opcional): Se o seu display for uma tag <input>, 
            // mude de '.innerHTML' para '.value' aqui e nas linhas abaixo.
            display.innerHTML = "Erro"; 
            currentExpression = "";
        } else {
            currentExpression = String(result);
            display.innerHTML = currentExpression;
        }
    } catch (error) {
        display.innerHTML = "Erro";
        currentExpression = "";
    }
}

function updateDisplay() {
    // CORREÇÃO 2: Se seu elemento HTML for um <input>, mude para: display.value = currentExpression;
    display.innerHTML = currentExpression; 
}

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (['/', 'Backspace', 'Enter'].includes(key)) {
        event.preventDefault();
    }

    if (/[0-9\.\+\-\*\/]/.test(key)) {
        pressed(key);
        triggerVisualEffect(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
        triggerVisualEffect('=');
    } else if (key === 'Backspace') {
        backspace();
        triggerVisualEffect('<');
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearAll();
        triggerVisualEffect('C');
    }
});

function triggerVisualEffect(keyChar) {
    const buttons = document.querySelectorAll('.btns .btn');
    
    buttons.forEach(button => {
        let buttonText = button.innerText.trim();
        
        if (buttonText === keyChar) {
            button.style.backgroundImage = 'none';
            button.style.backgroundColor = '#fff';
            button.style.color = '#000';
            
            setTimeout(() => {
                button.style.backgroundImage = '';
                button.style.backgroundColor = '';
                button.style.color = '';
            }, 150);
        }
    });
}