document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn?.querySelector('i');
    
    // Load theme
    if (localStorage.getItem('luxTheme') === 'light') {
        document.body.classList.add('light-mode');
        if(icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
    }

    // Toggle theme
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('luxTheme', isLight ? 'light' : 'dark');
            icon.classList.toggle('fa-sun');
            icon.classList.toggle('fa-moon');
        });
    }
});