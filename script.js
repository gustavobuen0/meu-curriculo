document.addEventListener('DOMContentLoaded', function () {
    // Cria o observador de interseção
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe 'visible' quando a seção entra na tela
                entry.target.classList.add('visible');
                // Para de observar a seção depois que ela apareceu
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5 // A seção precisa estar 50% visível para ativar a animação
    });

    // Começa a observar a seção
    const paragrafo = document.querySelector('.paragrafo');
    observer.observe(paragrafo);

    const apresentacao = document.querySelector('.apresentacao');
    observer.observe(apresentacao);
});

particlesJS("particles-js", {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#ffffff" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: false },
        size: { value: 3, random: true },
        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
        },
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
        },
        modes: {
            repulse: { distance: 100, duration: 0.4 },
            push: { particles_nb: 4 },
        },
    },
});

// Matrix rain effect
const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");

// Set canvas to full window size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Characters for the rain
const chars =
    "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@%&*";
const charArray = chars.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;

// Create drops for each column
const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = Math.floor((Math.random() * canvas.height) / fontSize);
}

// Draw function
function drawMatrix() {
    // Semi-transparent black to create trail effect
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff41";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop if it reaches bottom, with random chance
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

// Animation loop
function animate() {
    drawMatrix();
    requestAnimationFrame(animate);
}

// Start animation
animate();

// Resize canvas when window resizes
window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Terminal typing effect for last line
let commandIndex = 0;
const commandText = "initiate_recovery_protocol";
const promptElement = document.querySelector(".command");

function typeCommand() {
    if (commandIndex < commandText.length) {
        promptElement.textContent += commandText.charAt(commandIndex);
        commandIndex++;
        setTimeout(typeCommand, 100);
    }
}

// Start typing after a delay
setTimeout(typeCommand, 3000);

// Button hover effects
const buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
    button.addEventListener("mouseover", () => {
        button.style.boxShadow = "0 0 15px rgba(0, 255, 65, 0.8)";
    });

    button.addEventListener("mouseout", () => {
        button.style.boxShadow = "none";
    });
});