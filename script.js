function updateClock() {
    const now = new Date();

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const dayNum = now.getDate();
    const year = now.getFullYear();

    const dateStr = `${dayName}, ${monthName} ${dayNum}, ${year}`;
    document.getElementById("date").textContent = dateStr;

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;
    
    const hoursStr = String(hours).padStart(2, '0');
    
    document.getElementById("hours").textContent = hoursStr;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
    document.getElementById("ampm").textContent = ampm;
}

let clockInterval;
let is24HourFormat = false;
let isClockRunning = true;
let alarmTime = null;

function toggleTimeFormat() {
    is24HourFormat = !is24HourFormat;
    updateClock();
}

function changeBackgroundColor() {
    const colors = ['#1a1a1a', '#2c3e50', '#34495e', '#2c3e50', '#27ae60'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}

function toggleClock() {
    if (isClockRunning) {
        clearInterval(clockInterval);
        isClockRunning = false;
    } else {
        clockInterval = setInterval(updateClock, 1000);
        isClockRunning = true;
        updateClock();
    }
}

function setAlarm(hours, minutes) {
    alarmTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    
    
    const checkAlarm = () => {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        if (currentTime === alarmTime) {
            alert('ALARM!');
            alarmTime = null; 
        }
    };
    
    
    const originalUpdateClock = updateClock;
    updateClock = () => {
        originalUpdateClock();
        if (alarmTime) checkAlarm();
    };
}

clockInterval = setInterval(updateClock, 1000);
updateClock();


document.addEventListener('DOMContentLoaded', () => {
    const backgroundAudio = document.getElementById('background-audio');
    backgroundAudio.volume = 0.5;

    backgroundAudio.play() 
        .then(() => {
        })
        .catch(error => {
            
            console.log("Autoplay blocked. Music will start on first user click.");
            const startAudioOnInteraction = () => {
                backgroundAudio.play().catch(e => console.error("Could not play on click:", e));
                document.body.removeEventListener('click', startAudioOnInteraction);
            };
            document.body.addEventListener('click', startAudioOnInteraction, { once: true });
        });
});