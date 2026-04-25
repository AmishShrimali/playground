const root = document.documentElement;
const toggle = document.querySelector('#theme-toggle');
const year = document.querySelector('#year');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  root.classList.add('dark');
  toggle.textContent = '☀️';
}

toggle.addEventListener('click', () => {
  root.classList.toggle('dark');
  const darkModeEnabled = root.classList.contains('dark');
  localStorage.setItem('theme', darkModeEnabled ? 'dark' : 'light');
  toggle.textContent = darkModeEnabled ? '☀️' : '🌙';
});

year.textContent = new Date().getFullYear();
