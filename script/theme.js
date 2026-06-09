// Toggle between login and signup forms
function toggleTab(tab) {
    document.getElementById("login-tab").classList.add("hidden-tab");
    document.getElementById("signup-tab").classList.add("hidden-tab");
    document.getElementById(tab).classList.remove("hidden-tab");
}

// Toggle between dark and light themes
function toggleTheme() {
    const bodyElement = document.body;
    const isDarkTheme = bodyElement.classList.contains('dark-theme-bg');

    // Toggle theme classes
    bodyElement.classList.toggle('dark-theme-bg', !isDarkTheme);
    bodyElement.classList.toggle('light-theme-bg', isDarkTheme);

    // Toggle text color classes
    const textElements = document.querySelectorAll('.text-dark-theme, .text-light-theme');
    textElements.forEach(el => {
        el.classList.toggle('text-dark-theme', !isDarkTheme);
        el.classList.toggle('text-light-theme', isDarkTheme);
    });

    // Toggle button color classes
    const buttons = document.querySelectorAll('.btn-dark, .btn-light');
    buttons.forEach(btn => {
        btn.classList.toggle('btn-dark', !isDarkTheme);
        btn.classList.toggle('btn-light', isDarkTheme);
    });

    localStorage.setItem('theme', isDarkTheme ? 'light' : 'dark');
}

window.addEventListener('DOMContentLoaded', (e) => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-theme-bg', savedTheme === 'dark');
    document.body.classList.toggle('light-theme-bg', savedTheme === 'light');
});
