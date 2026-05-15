let text = 'Квиз для любителей кинематографа';
let i = 0;
let speed = 100;

function type() {
    if (i<text.length) {
        document.querySelector('h1').textContent+=text.charAt(i);
        i++;
        setTimeout(type, speed);
    }
}
type();

const btn = document.querySelector('#btn');
const answer = document.querySelectorAll('.answer');
const par = document.querySelector('#show');
const btnReset = document.querySelector('#reset');
const btnCheater = document.querySelector('#cheating');
const span = document.querySelectorAll('.mySpan');


btn.addEventListener('click', showResult);

function showResult(e) {
    e.preventDefault();
    let points = 0;
    answer.forEach(answer => {
        if(answer.checked) {
            points++;
        }
    })
    par.textContent = '🎞️ Ваши баллы: ' + points + '/10 🎞️';
};

btnReset.addEventListener('click', () => {
    location.reload(); 
    window.scrollTo(0, 0);
});

btnCheater.addEventListener('click', showAnswers);

function showAnswers(e) {
    e.preventDefault();
    span.forEach((span) => {
        span.style.display='inline-block';
    })
    window.scrollTo(0, 0);
};