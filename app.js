const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
    else {        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
}

toggleSwitch.addEventListener('change', switchTheme, false);

function updateTime() {
    const now = new Date();
    const options = {
        timeZone: "Europe/Berlin",
        hour: "2-digit",
        minute: "2-digit",
    };

    const timeString = new Intl.DateTimeFormat("uk-UA", options).format(now);

    document.querySelector(".current_time").textContent = timeString;
}

// оновлюємо кожну секунду
updateTime();
setInterval(updateTime, 1000);