function createHeart() {
    const container = document.getElementById('hearts-container');
    if(!container) return;
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤';
    const size = Math.random() * 150 + 100;
    heart.style.fontSize = size + 'px';
    heart.style.left = Math.random() * 100 + 'vw';
    const duration = Math.random() * 4 + 5;
    heart.style.animationDuration = duration + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(createHeart, 400);

function goToPass() {
    document.getElementById('screen-1').classList.add('hidden');
    document.getElementById('screen-2').classList.remove('hidden');
}

let input = "";
function pressKey(n) {
    const display = document.getElementById('pass-display');
    if (n === 'C') input = ""; else if (input.length < 6) input += n;
    display.value = input;
}

function checkPass() {
    if (input === "060625") {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        setTimeout(goToQR, 1000);
    } else {
        alert("password errata!");
        input = ""; document.getElementById('pass-display').value = "";
    }
}

function goToQR() {
    document.getElementById('screen-2').classList.add('hidden');
    document.getElementById('screen-3').classList.remove('hidden');
    const qrContainer = document.getElementById("qrcode");
    let hackerUrl = window.location.href.split('?')[0] + "?mode=hacker";
    new QRCode(qrContainer, {
        text: hackerUrl,
        width: 250, height: 250,
        colorDark : "#000000", colorLight : "#ffffff"
    });
}

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('mode') === 'hacker') {
    window.onload = startFinalEffect;
}

function startFinalEffect() {
    const canvas = document.createElement('canvas');
    canvas.className = 'hacker-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';

    const steamCode = "IMHF2-FPLN9-PWF3C";
    
    ctx.save();
    ctx.translate(window.innerWidth / 2, window.innerHeight / 2);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "white";
    ctx.font = "bold 65px monospace"; 
    ctx.textAlign = "center";
    ctx.fillText(steamCode, 0, 0);
    ctx.restore();
    
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const targetPoints = [];
    const step = 3; 

    for (let y = 0; y < canvas.height; y += step * dpr) {
        for (let x = 0; x < canvas.width; x += step * dpr) {
            const index = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
            if (imgData[index] > 128) {
                targetPoints.push({x: x/dpr, y: y/dpr});
            }
        }
    }

    targetPoints.sort(() => Math.random() - 0.5);

    let count = 0;
    
    function draw() {
        ctx.fillStyle = "rgba(255, 143, 163, 0.2)";
        ctx.font = "8px Arial";
        for(let j=0; j<5; j++) {
            ctx.fillText("ti amo", Math.random()*window.innerWidth, Math.random()*window.innerHeight);
        }

        if (count < targetPoints.length) {
            for (let i = 0; i < 40 && count < targetPoints.length; i++) {
                const p = targetPoints[count];
                ctx.fillStyle = "#ff2d55";
                ctx.beginPath();
                ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
                ctx.fill();
                count++;
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
}