const form = document.querySelector('form');
const input = document.getElementById('name');
const resultList = document.getElementById('results');
const resultDiv = document.querySelector('main div');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = input.value;
    if (value.trim().length === 0) return;
    addItem(value);
    input.value = '';
    input.focus();
});

resultDiv.addEventListener('scroll', ()=>{
    resultDiv.classList.toggle('hasScroll', resultDiv.scrollTop > 0);
})

function addItem(value) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    const button = document.createElement('button');
    button.textContent = 'Delele';
    button.onclick = () => removeItem(li);

    span.textContent = value;

    li.appendChild(span);
    li.appendChild(button);

    resultList.appendChild(li);
}

function removeItem(li) {
    li.classList.add('is-removing');
    li.addEventListener('animationend', () => {
        li.remove();
    }, { once: true });
}