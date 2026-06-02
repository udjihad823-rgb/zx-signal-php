/* ================= COMPLETE PASSWORD SYSTEM (START TODAY) ================= */

document.addEventListener('contextmenu', event => event.preventDefault());

// F12 এবং Ctrl+Shift+I 
document.onkeydown = function(e) {
    if (e.keyCode == 123 || (e.ctrlKey && e.shiftKey && e.keyCode == 73)) {
        return false;
    }
}

const ADMIN_PASSWORD = "zxx";
const START_DATE = new Date("2026-06-03T01:30:30").getTime();
const EXPIRY_TIME = 3 * 24 * 60 * 60 * 1000;

const PASSWORDS = [
    "HBB9VJUN03", "HHB6NJUN06", "BBH3DJUN09", "HVI8LJUN12", "HBI5QJUN15", 
  "BVH9AJUN18", "HBB2HJUN21", "HHB7MJUN24", "BBH4RJUN27", "HVI1ZJUN30", 
  "HBI6GJUL03", "BVH3VJUL06", "HBB8FJUL09", "HHB5KJUL12", "BBH9DJUL15", 
  "HVI2WJUL18", "HBI7PJUL21", "BVH4SJUL24", "HBB1NJUL27", "HHB6TJUL30", 
  "BBH3XAUG02", "HVI8BAUG05", "HBI5MAUG08", "BVH9LAUG11", "HBB2GAUG14", 
  "HHB7AAUG17", "BBH4VAUG20", "HVI1FAUG23", "HBI6QAUG26", "BVH3YAUG29", 
  "HBB8CSEP01", "HHB5HSEP04", "BBH9KSEP07", "HVI2NSEP10", "HBI7WSEP13"
];


/* ====== VIP COUNTDOWN SYSTEM (FIXED 3-LEVEL) ====== */

    // 1. Password Logic
    function getCurrentPassword() {
        const now = Date.now(), passed = now - START_DATE;
        if (passed < 0) return null;
        const index = Math.floor(passed / EXPIRY_TIME);
        return PASSWORDS[index] || null;
    }
function togglePass() { const p = document.getElementById('pass'); p.type = p.type === 'password' ? 'text' : 'password'; }
    
setInterval(() => {
    const now = Date.now();
    const passed = now - START_DATE;
    const index = Math.floor(passed / EXPIRY_TIME);
    const startEl = document.getElementById('passStartDay');
    const expEl = document.getElementById('passExpiredDay');
    const durationEl = document.getElementById('vipCountdown');

    if (!durationEl) return;

    if (passed < 0) {
        durationEl.innerText = "WAITING FOR START...";
    } else {
        
        const currentStart = START_DATE + (index * EXPIRY_TIME);
        const currentExpiry = currentStart + EXPIRY_TIME;
        
        const format = (t) => new Date(t).toLocaleString('en-GB', { 
            day: '2-digit', month: 'short', year: 'numeric', 
            hour: '2-digit', minute: '2-digit', hour12: true 
        }).replace(',', '');

        const rem = currentExpiry - now;
        const d = Math.floor(rem / 86400000);
        const h = Math.floor((rem % 86400000) / 3600000);
        const m = Math.floor((rem % 3600000) / 60000);
        const s = Math.floor((rem % 60000) / 1000);

        if(startEl) startEl.innerText = `🧭 Password start day: ${format(currentStart)}`;
        if(expEl) expEl.innerText = `⌛ Expired day ${format(currentExpiry)}`;
        durationEl.innerText = `📡 DURATION ༶ ${d}d ${h}h ${m}m ${s}s`;
    }
}, 1000);

// ================= LOGIN SYSTEM =================
const loginBox = document.getElementById('loginBox');
const engineBox = document.getElementById('engineBox');
const wrap = document.getElementById('wrap');
const vipCountdown = document.getElementById("vipCountdown");
const vipFrame = document.getElementById('vipFrame');
const card = document.getElementById('card');
const countNumEl = document.getElementById('countNum');

/* ==============🦺 DKWIN  HZNICE  BDWIN DOMAIN LISTS 🦺============ */
/*=====================DK WIN DOMAIN ====================*/
const dkDomains = [
  "https://dkwin17.com","https://dkwin18.com"
];
/*=====================HZNICE DOMAIN ===================*/
const hzDomains = [
  "https://hgnice9.com","https://hgnice6.com"
];
/*=====================BDWIN DOMAIN ===================*/
const bdDomains = [
  "https://4bdwin24.com","https://11bdwin24.com"
];
let engineDomains = [], enginePath = "", i = 0, retryTimer = null, maxRetries = 15, retries = 0;
let currentEngineType = ""; 

/* ================= NEW GLITCH CRITICAL SYSTEM (ERROR FREE) ================= */
const targetLockedHTML = `
  <div id="targetOverlay" style="
      display:none; 
      position:fixed; 
      inset:0; 
      background: #000; 
      z-index:999999999; 
      flex-direction:column; 
      align-items:center; 
      justify-content:center; 
      font-family: 'Courier New', monospace;
      overflow: hidden;
      border: 10px solid #ff0000;
      box-sizing: border-box;">
    
    <div style="position:relative; z-index:100; text-align:center;">
       <div id="countNum" style="font-size:250px; color:#fff; font-weight:900; line-height: 1; text-shadow: 8px 0 #ff0000, -8px 0 #00ffff;">5</div>
       <div style="color: #ff0000; font-weight: bold; margin-top: 20px; letter-spacing: 5px; animation: blink 0.3s infinite;">SYSTEM FAILURE</div>
    </div>

    <style>
      @keyframes blink { from { opacity: 1; } to { opacity: 0.1; } }
      #countNum { animation: shake-num 0.1s infinite; }
      @keyframes shake-num {
        0% { transform: translate(2px, -2px); }
        50% { transform: translate(-2px, 2px); }
        100% { transform: translate(0, 0); }
      }
    </style>
  </div>
`;

document.body.insertAdjacentHTML('beforeend', targetLockedHTML);

const targetOverlay = document.getElementById('targetOverlay');
const countNum = document.getElementById('countNum');


function unlock() {
  const input = document.getElementById('pass').value;
  const currentPass = getCurrentPassword();

  
  if (input === ADMIN_PASSWORD || input === currentPass) {
    if (typeof clickSound !== 'undefined') clickSound.play();
    document.getElementById('loginBox').style.display = "none";
    document.getElementById('engineBox').style.display = "flex"; 
    window.canSelectGame = true;
  } 
  
  else {
    if (navigator.vibrate) navigator.vibrate([500, 100, 500]);
    document.body.classList.add('vibrate-screen'); 
    
    if(typeof lockedSound !== 'undefined' && lockedSound) {
        lockedSound.currentTime = 0;
        lockedSound.play();
    }

    setTimeout(() => {
        document.body.classList.remove('vibrate-screen');
        
        if(typeof targetOverlay !== 'undefined') targetOverlay.style.display = "flex";
        
        let count = 5; 
        if(typeof countNum !== 'undefined') countNum.textContent = count; 

        let timer = setInterval(() => {
            count--;
            if(count > 0) {
                if(typeof countNum !== 'undefined') countNum.textContent = count;
                if (navigator.vibrate) {
                    navigator.vibrate([1000, 50, 1000, 50, 1000, 50, 1000]); 
                }
            } else {
                clearInterval(timer);
                if (navigator.vibrate) navigator.vibrate(2000); 
                location.href = "https://t.me/VIPTEAM77"; 
            }
        }, 1000);
    }, 4000);
  }
} 


let wasOffline = false; 
const errorOverlay = document.getElementById('zx-error-overlay');
const netSpeedDisp = document.getElementById('netSpeed'); 
const netKbsDisp = document.getElementById('netKbs');
const userCountDisp = document.getElementById('userCount');
const backupErrorAudio = new Audio(); 

function systemSpeak(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0; 
        window.speechSynthesis.speak(utterance);
    }
}

function updateSystemStats() {
    const vibSound = document.getElementById('vibrateSound');

    if (navigator.onLine) {
        if (wasOffline) {
            wasOffline = false;
            
            document.body.classList.remove('vibrate-screen'); 
            if (vibSound) {
                vibSound.pause();
                vibSound.currentTime = 0;
            }
            
            systemSpeak("Connection Restored.");
            setTimeout(() => location.reload(), 1000); 
            return;
        }

        if(errorOverlay) errorOverlay.style.display = 'none';
        document.body.classList.remove('is-offline');
        document.body.classList.remove('vibrate-screen');

    } else {
        if (!wasOffline) {
            wasOffline = true;
            systemSpeak("Connection lost.");
            
            document.body.classList.add('vibrate-screen'); 

            
            if (navigator.vibrate) {
                navigator.vibrate([500, 100, 500, 100, 500]); 
            }
            
            if (vibSound) {
                vibSound.currentTime = 0; 
                vibSound.play().catch(() => {});
            }
        }
        if(errorOverlay) errorOverlay.style.display = 'flex';
        document.body.classList.add('is-offline');
    }
}

setInterval(updateSystemStats, 1000);

document.addEventListener('click', () => { 
    if (navigator.onLine) systemSpeak("System ready.");
}, { once: true });

window.addEventListener('online', updateSystemStats);
window.addEventListener('offline', updateSystemStats);

if (typeof initPod === 'function') initPod();
updateSystemStats();



/* =========🏮 LOAD DOMAIN WITH SAFE RETRY 🏮============ */

function loadDomain() {

  const vipFrame = document.getElementById('vipFrame');
  if(!vipFrame || !engineDomains || engineDomains.length === 0) return;

  vipFrame.src = engineDomains[i] + enginePath;

  if(retryTimer) clearTimeout(retryTimer);

  retryTimer = setTimeout(() => {
    retries++;
    if(retries > maxRetries){
      alert("domains failed ");
      return;
    }
    i = (i + 1) % engineDomains.length;
    loadDomain();
  }, 6000);
}

const mainFrame = document.getElementById('vipFrame');
if (mainFrame) {
  mainFrame.onload = () => {
    if(retryTimer) clearTimeout(retryTimer);
  };
}

function chooseEngine(type) {
    currentEngineType = type; 
    
    if (type === "dk") {
        engineDomains = dkDomains;
        enginePath = "/#/register?invitationCode=38661111853";
    } else if (type === "hz") {
        engineDomains = hzDomains;
        enginePath = "/#/register?invitationCode=23722659488";
    } else if (type === "bd") {
        engineDomains = bdDomains;
        enginePath = "/#/register?inviteCode=4SQR8RN"; 
    }

    let soundId = "";
    if (type === "dk") soundId = 'dkwinSound';
    else if (type === "hz") soundId = 'hzniceSound';
    else if (type === "bd") soundId = 'bdwinSound'; 

    if (soundId) {
        const sound = document.getElementById(soundId);
        if (sound) {
            sound.play().catch(error => console.log("Audio blocked by browser:", error));
        }
    }

    const engineBox = document.getElementById('engineBox');
    const vipFrameEl = document.getElementById('vipFrame');
    const wrap = document.getElementById('wrap');

    if (engineBox) engineBox.style.display = "none";
    if (vipFrameEl) vipFrameEl.style.display = "block";
    if (wrap) wrap.style.display = "flex";

    i = 0; retries = 0;
    loadDomain();
    if (typeof startSystem === 'function') startSystem();
}

const passField = document.getElementById('pass');
if (passField) {
    passField.addEventListener('input', () => {
        if (typeof typeSound !== 'undefined' && typeSound) { 
            typeSound.currentTime = 0; 
            typeSound.play().catch(() => {}); 
        }
        const loginBox = document.getElementById('loginBox');
        if (loginBox) loginBox.classList.add('input-focus-glow');
    });
    passField.addEventListener('blur', () => {
        const loginBox = document.getElementById('loginBox');
        if (loginBox) loginBox.classList.remove('input-focus-glow');
    });
}


/* ==================== 👆 DRAG LOGIC (Pointer Events) 👆 ==================== */
let isDragging = false, offset = { x: 0, y: 0 };

card.addEventListener('pointerdown', (e) => {
    isDragging = true;
    offset.x = e.clientX - card.getBoundingClientRect().left;
    offset.y = e.clientY - card.getBoundingClientRect().top;
    card.setPointerCapture(e.pointerId);
});

window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    card.style.left = (e.clientX - offset.x) + 'px';
    card.style.top = (e.clientY - offset.y) + 'px';
    card.style.position = 'fixed'; // Ensure fixed position during drag
});

window.addEventListener('pointerup', () => isDragging = false);

// Domain Lock Code for habib
const myDomain = "habib-number-hok-php.netlify.app"; 
if (window.location.hostname !== myDomain && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
    alert("Unauthorized access! This script is protected by habib.");
    document.body.innerHTML = "<h1 style='color:red; text-align:center; margin-top:50px;'>This is a stolen copy! <br> Please visit the original site: " + myDomain + "</h1>";
    window.location.href = "https://" + myDomain;
}

// ================= ULTIMATE PREDICTION ENGINE (TREND FOCUS) =================//
const timerEl = document.getElementById("timer");
const clockEl = document.getElementById("clock");
const resText = document.getElementById("resText");
const colorBox = document.getElementById("colorBox");
const colorText = document.getElementById("colorText");
const numsEl = document.getElementById("nums");

let fullGameHistory = []; 
let bH = [], cH = [], nH = [];
const API_URL = "https://www.gajarbotol.site/hack/30.php";

const streak = (arr, len) => arr.length >= len && arr.slice(-len).every(x => x === arr.at(-1));

/* ==================== 1. DATA FETCHING AND ANALYSIS ==================== */
async function fetchAndAnalyzeData() {
  try {
    const response = await fetch(API_URL);
    const rootData = await response.json();

    if (rootData && rootData.status && Array.isArray(rootData.data)) {
      fullGameHistory = rootData.data; 

      bH = fullGameHistory.map(item => parseInt(item.number) >= 5 ? "BIG" : "SMALL");
      cH = fullGameHistory.map(item => {
        const col = item.color ? item.color.toLowerCase() : "";
        if (col.includes("green")) return "GREEN";
        if (col.includes("red")) return "RED";
        return "VIOLET";
      });
      nH = fullGameHistory.map(item => parseInt(item.number));

      return fullGameHistory;
    }
  } catch (error) {
    console.error("API OFFLINE  ! ", error);
  }
  return null;
}

/* ==================== 2. BIG / SMALL ENGINE ==================== */
function calculateAdvancedBS() {
  if (bH.length === 0) return Math.random() < 0.5 ? "BIG" : "SMALL";
  
  const checkBH = [...bH].reverse();
  const currentLastB = checkBH.at(-1); 
  
  if (streak(checkBH, 5)) return currentLastB === "BIG" ? "SMALL" : "BIG"; 
  if (streak(checkBH, 4)) return currentLastB; 

  if (checkBH.length >= 3) {
    const last3 = checkBH.slice(-3);
    if (last3[0] === "BIG" && last3[1] === "SMALL" && last3[2] === "BIG") return "SMALL";
    if (last3[0] === "SMALL" && last3[1] === "BIG" && last3[2] === "SMALL") return "BIG";
  }

  let bigWeight = 0.5; 
  const recent10 = checkBH.slice(-10);
  const bigsIn10 = recent10.filter(x => x === "BIG").length;
  
  if (bigsIn10 >= 7) bigWeight -= 0.35; 
  if (bigsIn10 <= 3) bigWeight += 0.35; 

  return Math.random() < bigWeight ? "BIG" : "SMALL";
}

/* ==================== 3. COLOR ENGINE ==================== */
function calculateAdvancedColor() {
  if (cH.length === 0) return Math.random() < 0.5 ? "GREEN" : "RED";
  
  const checkCH = [...cH].reverse();
  const currentLastC = checkCH.at(-1);
  
  if (streak(checkCH, 4)) return currentLastC === "GREEN" ? "RED" : "GREEN"; 
  if (streak(checkCH, 3)) return currentLastC;

  const recent12 = checkCH.slice(-12);
  const greenCount = recent12.filter(x => x === "GREEN").length;
  let colorBias = 0.5;
  
  if (greenCount >= 8) colorBias -= 0.30; 
  if (recent12.length - greenCount >= 8) colorBias += 0.30; 

  return Math.random() < colorBias ? "GREEN" : "RED";
}

/* ==================== 4. PROBABILITY MATRIX NUMBERS ==================== */
function calculateAdvancedNumbers(predictedBS, predictedColor) {
  let matrixPool = [];
  if (predictedBS === "BIG") {
    matrixPool = (predictedColor === "GREEN") ? [5, 7, 9] : [6, 8];
  } else {
    matrixPool = (predictedColor === "GREEN") ? [1, 3] : [0, 2, 4];
  }
  return matrixPool.sort(() => Math.random() - 0.5).slice(0, 2);
}

/* ==================== 5. UI UPDATE ENGINE ==================== */
async function updatePrediction() {
  await fetchAndAnalyzeData();

  const bs = calculateAdvancedBS(); 
  const color = calculateAdvancedColor(); 
  const numsArr = calculateAdvancedNumbers(bs, color); 

  if (resText) {
    resText.innerText = bs;
    resText.className = "resultText " + (bs === "BIG" ? "big" : "small");
  }
 
  if (colorText) {
    colorText.innerText = color;
    colorText.className = "colorText " + (color === "GREEN" ? "green" : "red");
  }

  if (numsEl) {
    numsEl.innerHTML = ""; 
    numsArr.forEach(n => {
      const el = document.createElement("div");
      let colorClass = (n === 0 || n === 5) ? "violetNum" : ([1, 3, 7, 9].includes(n) ? "greenNum" : "redNum");
      el.className = "num " + colorClass;
      el.innerText = n;
      numsEl.appendChild(el);
    });
  }
}

// ================= 30s TIMER & SYSTEM START =================
let baseTime = Math.floor(Date.now() / 30000) * 30000;
let soundPlayed = false; 

function startSystem() {
    
    const resText = document.getElementById('resText'); 
    const numsEl = document.getElementById('nums'); 
    const timerEl = document.getElementById('timer'); 
    const clockEl = document.getElementById('clock'); 
    const loaderEl = document.getElementById('loaderEl');

    updatePrediction(); 
    
    setInterval(() => {
        const diff = Date.now() - baseTime;
        const sec = 30 - Math.floor(diff / 1000);
        
        if (timerEl) timerEl.innerText = Math.max(1, sec);
        if (clockEl) clockEl.innerText = new Date().toLocaleTimeString();
        
        if (sec === 30 || sec === 29 || sec === 1 || sec === 0) {
            if (resText) resText.style.visibility = "hidden"; 
            if (numsEl) numsEl.style.visibility = "hidden";
            
            if (loaderEl) {
                loaderEl.classList.remove('hidden-loader');
                loaderEl.classList.add('visible-loader');
            }
            soundPlayed = false;
        } else {
            
            if (!soundPlayed) {
                const prdckSound = document.getElementById('prdckSound');
                if (prdckSound) {
                    prdckSound.currentTime = 0;
                    prdckSound.play().catch(e => console.log("Audio gesture waiting."));
                }
                soundPlayed = true; 
            }
            if (resText) resText.style.visibility = "visible"; 
            if (numsEl) numsEl.style.visibility = "visible";
                       
            if (loaderEl) {
                loaderEl.classList.remove('visible-loader');
                loaderEl.classList.add('hidden-loader');
            }
        }
        if (diff >= 30000) {
            baseTime += 30000;
            updatePrediction();
        }
    }, 200);
}

// ================= LIVE PERIOD =================
function pad(n){return String(n).padStart(2,'0');}
(function liveWinGo(){
  const el=document.getElementById("dPeriod");
  const now=new Date(); const utc6=new Date(now.getTime()+6*3600*1000);
  const dayStart=new Date(utc6); dayStart.setUTCHours(6,0,0,0);
  let diffMs=utc6-dayStart;
  let periodIndex=diffMs>=0?Math.floor(diffMs/30000)+1:Math.floor((diffMs+86400000)/30000)+1;
  if(periodIndex<1) periodIndex=1; if(periodIndex>2880) periodIndex=2880;
  const y=utc6.getUTCFullYear(), m=pad(utc6.getUTCMonth()+1), d=pad(utc6.getUTCDate());
  if(el) el.innerText=`${y}${m}${d}-${String(periodIndex).padStart(4,'0')}`;
  const msUntilNext=30000-(utc6.getSeconds()*1000+utc6.getMilliseconds());
  setTimeout(liveWinGo, msUntilNext+5);
})();

/* ==================== 🛠️ TOGGLE UI 🛠️ ==================== */
document.getElementById('zxToggle').addEventListener('click', () => {
    const body = document.getElementById('zxBody');
    const clonSound = document.getElementById('clonSound'); 
    if (clonSound) {
        clonSound.currentTime = 0; 
        clonSound.play();
    }
    if (body.style.display === "block") {
        body.style.display = "none";
    } else {
        body.style.display = "block";
    }
});
