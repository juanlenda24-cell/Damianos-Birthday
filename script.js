
// ======================================
// DAMIANOS.exe
// BIRTHDAY PROTOCOL 2026
// ======================================

const terminal = document.getElementById("terminal-text");
const loadingBar = document.getElementById("loading-bar");
const loadingStatus = document.getElementById("loading-status");
const startButton = document.getElementById("start-button");
const birthdayMessage = document.getElementById("birthday-message");

// COMANDOS DO SISTEMA

const commands = [
    "root@damianos:~$ initializing_birthday_protocol...",
    "[+] Initializing core modules...",
    "[+] Loading memories and achievements...",
    "[+] Scanning database...",
    "[+] Searching for something extraordinary...",
    "[!] SPECIAL EVENT DETECTED!",
    "[+] Identity confirmed: DAMIANOS SOTIRAKIS DE OLIVEIRA",
    "[+] Verifying birthday credentials...",
    "[+] Birthday protocol authorized!",
    "[ACCESS GRANTED] Welcome, Damianos!"
];

// PAUSA ENTRE OS COMANDOS

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ESCREVER COMANDOS NO TERMINAL

async function initializeSystem() {

    loadingStatus.textContent = "INITIALIZING SYSTEM...";

    for (let i = 0; i < commands.length; i++) {

        const line = document.createElement("div");

        line.classList.add("terminal-line");

        if (commands[i].includes("[!]")) {
            line.classList.add("warning");
        }

        if (commands[i].includes("ACCESS GRANTED")) {
            line.classList.add("success");
        }

        line.textContent = commands[i];

        terminal.appendChild(line);

        const progress = ((i + 1) / commands.length) * 100;

        loadingBar.style.width = progress + "%";

        loadingStatus.textContent =
            "SYSTEM LOADING... " + Math.round(progress) + "%";

        await wait(850);
    }

    loadingStatus.textContent = "SYSTEM READY // ACCESS AUTHORIZED";

    startButton.disabled = false;

    startButton.textContent = "DESBLOQUEAR SURPRESA";
}

// BOTÃO DE ACESSO

startButton.addEventListener("click", async function () {

    startButton.disabled = true;

    startButton.textContent = "ACCESSING...";

    await wait(1000);

    birthdayMessage.classList.remove("hidden");

    birthdayMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    startButton.textContent = "SURPRESA DESBLOQUEADA";

});

// INICIAR AUTOMATICAMENTE

window.addEventListener("load", function () {
    initializeSystem();
});
