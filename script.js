const openCard = document.getElementById('mullet');
const closedCard = document.getElementById('close-card');
const card = document.getElementById('product-card');

const headerBlur = document.getElementById('header-blur');
const mainBlur = document.getElementById('main-blur');

openCard.addEventListener('click', () => {
    card.classList.add('visible');
    headerBlur.classList.add('blur');
    mainBlur.classList.add('blur');
    document.body.style.overflow = 'hidden';
});

closedCard.addEventListener('click', () => {
    card.classList.remove('visible');
    headerBlur.classList.remove('blur');
    mainBlur.classList.remove('blur');
    document.body.style.overflow = '';
});
