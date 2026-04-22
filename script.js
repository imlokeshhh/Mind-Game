// 🌙 Theme Setup
const body = document.body;
const icon = document.getElementById("icon");

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        body.classList.add("light");
        body.classList.remove("dark");
        if (icon) icon.textContent = "☀️";
    } else {
        body.classList.add("dark");
        body.classList.remove("light");
        if (icon) icon.textContent = "🌙";
    }
}

// Toggle Theme
function toggleTheme() {
    if (body.classList.contains("dark")) {
        body.classList.replace("dark", "light");
        if (icon) icon.textContent = "☀️";
        localStorage.setItem("theme", "light");
    } else {
        body.classList.replace("light", "dark");
        if (icon) icon.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    }
}

// 🎮 Game Flow
let nameLength = 0;
let userInput = [];

// Step 1 → Start Game
function startGame() {
    document.getElementById("landing").style.display = "none";
    document.getElementById("questionPage").style.display = "block";
}

// Step 2 → Get length → go to grid
function submitLength() {
    const length = document.getElementById("lengthInput").value;

    if (!length) {
        alert("Enter number!");
        return;
    }

    nameLength = length;

    document.getElementById("questionPage").style.display = "none";
    document.getElementById("gridPage").style.display = "block";
}

// Step 3 → Take row input → TRANSPOSE LOGIC
function processGridInput() {
    const input = document.getElementById("rowInput").value;

    if (!input) {
        alert("Enter values!");
        return;
    }

    const nums = input.split("").map(Number);

    const grid1 = [
        ["A","B","C","D","E","F"],
        ["G","H","I","J","K","L"],
        ["M","N","O","P","Q","R"],
        ["S","T","U","V","W","X"],
        ["Y","Z","","","",""]
    ];

    // Step 1: pick rows
    let selectedRows = nums.map(n => grid1[n - 1]);

    // Step 2: transpose
    let transpose = [];

    for (let i = 0; i < 6; i++) {
        let row = [];
        for (let j = 0; j < selectedRows.length; j++) {
            row.push(selectedRows[j][i] || "");
        }
        transpose.push(row);
    }

    // 🔥 SAVE THIS (VERY IMPORTANT)
    generatedGrid = transpose;

    // Step 3: display
    let output = "";

    transpose.forEach((r, index) => {
        output += `
            <div class="row">
                <span class="num">${index + 1}.</span>
                <span class="letters">${r.join(" ")}</span>
            </div>
        `;
    });

    document.getElementById("gridPage").style.display = "none";
    document.getElementById("transposePage").style.display = "block";

    document.getElementById("transposeGrid").innerHTML = output;
}

function decodeName() {
    const input = document.getElementById("secondInput").value;
    
    if (!input) {
        alert("Enter values!");
        return;
    }
    
    const positions = input.split("").map(Number);
    
    // Show thinking animation
    document.getElementById("thinking").style.display = "block";
    document.getElementById("result").innerText = "";
    
    setTimeout(() => {
        let result = "";
        
        for (let i = 0; i < positions.length; i++) {
            let row = positions[i] - 1;
            let col = i;
            
            result += generatedGrid[row][col];
        }
        
        // Hide thinking
        document.getElementById("thinking").style.display = "none";
        
        // Show result
        document.getElementById("result").innerText =
        " Your Name is: " + result;
        document.getElementById("playAgainBtn").style.display = "block";
        
    }, 2500); // 2.5 seconds delay
    // inside decodeName() after result
}

function highlightRows(value, pageId) {
    const rows = document.querySelectorAll(`#${pageId} .row`);

    let lastChar = value.slice(-1);
    let n = Number(lastChar);

    if (!n || n > rows.length) return;

    // 🔍 Step 1: scan all rows
    rows.forEach((row, index) => {
        setTimeout(() => {
            row.classList.add("scan");

            setTimeout(() => {
                row.classList.remove("scan");
            }, 500);
        }, index * 80); // stagger effect
    });

    // 🎯 Step 2: blink selected row after scan
    setTimeout(() => {
        let row = rows[n - 1];

        row.classList.add("blink");

        setTimeout(() => {
            row.classList.remove("blink");
        }, 600);

    }, rows.length * 80);
}

function restartGame() {

    // Clear inputs
    document.getElementById("lengthInput").value = "";
    document.getElementById("rowInput").value = "";
    document.getElementById("secondInput").value = "";

    // Clear result
    document.getElementById("result").innerText = "";
    document.getElementById("thinking").style.display = "none";

    // Clear generated grid
    document.getElementById("transposeGrid").innerHTML = "";

    // Reset pages
    document.getElementById("transposePage").style.display = "none";
    document.getElementById("gridPage").style.display = "none";
    document.getElementById("questionPage").style.display = "none";

    // Go back to start
    document.getElementById("landing").style.display = "block";
    // Hide button again
    document.getElementById("playAgainBtn").style.display = "none";
}

// Run on load
loadTheme();