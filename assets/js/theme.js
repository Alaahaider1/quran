(function () {
    const storageKey = 'quran-theme';
    let theme = 'light';

    try {
        theme = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
    } catch (error) {
        // Keep the default light theme when storage is unavailable.
    }

    document.documentElement.dataset.theme = theme;

    function applyTheme(nextTheme, persist) {
        theme = nextTheme === 'dark' ? 'dark' : 'light';
        document.documentElement.dataset.theme = theme;

        const button = document.querySelector('#themeToggle');
        if (button) {
            const icon = button.querySelector('i');
            const label = button.querySelector('span');
            const dark = theme === 'dark';
            icon.className = `fa ${dark ? 'fa-sun' : 'fa-moon'}`;
            label.textContent = dark ? 'الوضع الفاتح' : 'الوضع الداكن';
            button.setAttribute('aria-label', dark ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الداكن');
            button.setAttribute('aria-pressed', String(dark));
        }

        if (persist) {
            try {
                localStorage.setItem(storageKey, theme);
            } catch (error) {
                // The theme still applies for this visit if storage is unavailable.
            }
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(theme, false);
        const button = document.querySelector('#themeToggle');
        if (button) {
            button.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', true));
        }
    });

    window.addEventListener('storage', event => {
        if (event.key === storageKey) applyTheme(event.newValue, false);
    });
})();
