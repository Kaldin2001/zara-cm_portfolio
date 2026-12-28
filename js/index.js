const toggleBtn = document.getElementById('theme-toggle');
const icon = toggleBtn.querySelector('i');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');

function applyTheme(isDark) {
    root.classList.toggle('dark-mode', isDark);
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

applyTheme(savedTheme === 'dark');

toggleBtn.addEventListener('click', () => {
    const isDark = !root.classList.contains('dark-mode');
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});