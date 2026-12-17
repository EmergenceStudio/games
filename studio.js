const about = document.querySelector('.about');
const studio = document.querySelector('#studio');

if (typeof studio.showModal === 'function') {
  about.hidden = false;
  about.addEventListener('click', () => studio.showModal());
  studio.addEventListener('click', (event) => {
    if (event.target === studio || event.target.closest('.close')) studio.close();
  });
}
