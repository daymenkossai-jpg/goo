function checkTimeWithinNMinutes(timingString, n) {
  const parts = timingString.trim().split(' ');
  if (parts.length !== 2) return false;

  const [datePart, timePart] = parts;
  const [day, month, year] = datePart.split('-').map(Number);
  const [hours, minutes] = timePart.split(':').map(Number);

  const inputDate = new Date(year, month - 1, day, hours, minutes);
  if (isNaN(inputDate.getTime())) return false;

  if (
    inputDate.getFullYear() !== year ||
    inputDate.getMonth() !== month - 1 ||
    inputDate.getDate() !== day ||
    inputDate.getHours() !== hours ||
    inputDate.getMinutes() !== minutes
  ) {
    return false;
  }

  const now = new Date();
  const diffMs = Math.abs(now - inputDate);
  const diffMinutes = diffMs / (1000 * 60);

  return diffMinutes <= n;
}


//Key Pressed
function charPress(char, ctrlReq, callback) {
  document.addEventListener('keydown', (event) => {
    const pressedChar = event.key.toLowerCase();
    const targetChar = char.toLowerCase();

    if (ctrlReq) {
      if (event.ctrlKey && pressedChar === targetChar) {
        callback();
      }
    } else {
      if (!event.ctrlKey && pressedChar === targetChar) {
        callback();
      }
    }
  });
}


// Function to check if the time is within 2 minutes of now
function checkTime2Minutes(timingString) {
  return checkTimeWithinNMinutes(timingString, 2);
}

//noooooooooooooooow

// Function to check time
function checkTime(timingString) {
  return !checkTimeWithinNMinutes(timingString, 3);
}


//Checking all Boxes First




     charPress("s",false,()=>{

      const taskList = document.getElementsByClassName("ui-widget-content jqgrow ui-row-ltr")
 for (const task of taskList){
 const cell = task.children[13]
 if (cell) {
   const timingString = cell.innerText
   if (checkTimeWithinNMinutes(timingString, 4)) {
     const checkbox = task.children[0]
     if (checkbox) checkbox.click()
   }
 }
 }

   const claimBtn = document.querySelector("#claimTask")
   if (claimBtn) claimBtn.click()
   waitAndClick("body > div.bootbox.modal.fade.bootbox-confirm.in > div > div > div.modal-footer > button.btn.btn-primary", 2000, 25)
   waitAndClick("body > div.bootbox.modal.fade.bootbox-alert.in > div > div > div.modal-footer > button", 2000, 25)
   waitAndClick("body > div.bootbox.modal.fade.bootbox-alert.in > div > div > div.modal-footer > button", 2000, 25)
   waitAndClick("#viewGlobalTaskData", 2000, 25)

})

function clickGoButton() {
  const goBtn = document.querySelector("#viewGlobalTaskData")
  if (goBtn) goBtn.click()
}

function waitAndClick(selector, maxWaitMs = 2000, intervalMs = 25) {
  const start = Date.now()
  const tick = () => {
    const el = document.querySelector(selector)
    if (el) {
      el.click()
    } else if (Date.now() - start < maxWaitMs) {
      setTimeout(tick, intervalMs)
    }
  }
  tick()
}

charPress("f", false, () => {
  const goBtn = document.querySelector("#viewGlobalTaskData")
  if (goBtn) {
    goBtn.click()
  } else {
    console.log("Button #viewGlobalTaskData not found.")
  }
})



//Approve TASK SHORTCUT


 charPress("+",false,()=>{
 let approveBtn = document.querySelector('#submitEditPrepaidID')
 if (approveBtn) approveBtn.click()

 setTimeout(()=>{
  let okApprove = document.querySelector('body > div.bootbox.modal.fade.bootbox-confirm.in > div > div > div.modal-footer > button.btn.btn-primary')
  if (okApprove) okApprove.click()
},200)

 if (typeof countToday === 'number') {
   countToday++
   console.log(countToday)
 } else {
   window.countToday = 1
   console.log(window.countToday)
 }

})

let autoRun = false
let autoTimer = null
let autoInterval = 500
let busy = false

function claimCycle() {
  if (busy) return
  const taskList = document.getElementsByClassName("ui-widget-content jqgrow ui-row-ltr")
  let selectedCount = 0
  for (const task of taskList){
    const cell = task.children[13]
    if (cell) {
      const timingString = cell.innerText
      if (checkTimeWithinNMinutes(timingString, 4)) {
        const checkbox = task.children[0]
        if (checkbox) {
          checkbox.click()
          selectedCount++
        }
      }
    }
  }
  if (selectedCount > 0) {
    const claimBtn = document.querySelector("#claimTask")
    if (claimBtn) {
      busy = true
      claimBtn.click()
      waitAndClick("body > div.bootbox.modal.fade.bootbox-confirm.in > div > div > div.modal-footer > button.btn.btn-primary", 2000, 25)
      waitAndClick("body > div.bootbox.modal.fade.bootbox-alert.in > div > div > div.modal-footer > button", 2000, 25)
      waitAndClick("body > div.bootbox.modal.fade.bootbox-alert.in > div > div > div.modal-footer > button", 2000, 25)
      waitAndClick("#viewGlobalTaskData", 2000, 25)
      setTimeout(() => { busy = false }, 800)
    }
    autoInterval = 200
  } else {
    const goBtn = document.querySelector("#viewGlobalTaskData")
    if (goBtn) goBtn.click()
    autoInterval = 1000
  }
}

function startAutoRun(intervalMs) {
  if (autoRun) return
  autoRun = true
  autoInterval = intervalMs
  const loop = () => {
    if (!autoRun) return
    claimCycle()
    autoTimer = setTimeout(loop, autoInterval)
  }
  loop()
}

function stopAutoRun() {
  autoRun = false
  if (autoTimer) {
    clearTimeout(autoTimer)
    autoTimer = null
  }
}

charPress("g", false, () => {
  if (autoRun) stopAutoRun()
  else startAutoRun(500)
})


function sanitizeCommuneValue(v) {
  return v.replace(/-/g, ' ').replace(/'/g, ' ').replace(/\//g, ' ').replace(/é/g, 'e').replace(/\s+/g, ' ').trim()
}

function normalizeCommune(v) {
  const s = sanitizeCommuneValue(v).toLowerCase()
  const map = {
    "les eucaliptus cherarba": "Les Eucaliptus",
    "b e bahri": "Bordj El Bahri",
    "o fayet": "Ouled Fayet",
    "bir kadem r1 texriane r3": "BIR KADEM",
    "staoueli r2": "Staoueli",
    "reghaia r1": "Reghaia",
    "bologhine r1": "Bologhine Ben Ziri",
    "douera r2": "Douera",
    "el kennar": "El Kennar Nouchfi",
    "draria r2": "Draria",
    "alger haute casbah r1": "Casbah",
    "dely ibrahim r2": "Dely Ibrahim",
    "mohammadia r2": "Mohammadia",
    "khraissia r3": "Khraissia",
    "bordj el kiffan faizi": "Bordj El Kifan",
    "kouba rce": "Kouba",
    "saoula r3": "Saoula",
    "baba hassen r3": "Baba Hassen",
    "bachdjarah r1": "BACHDJARAH",
    "beni messous r2": "Beni Messous",
    "staoueli c": "Staoueli",
    "ayn taya r1": "Ayn Taya",
    "hydra rhc": "Hydra",
    "el achour r4": "El Achour",
    "oued el semar r2": "Oued El Semar",
    "alger mohammed v": "Mohammed Belouizdad",
    "baraki bar si lakhdar r3": "Baraki",
    "alger sidi m hamed": "SIDI M HAMED",
    "souidania r3": "Souidania",
    "constantine el gamas": "El Gamas",
    "constantine wilaya": "Les Eucaliptus"
  }
  return map[s] || sanitizeCommuneValue(v)
}

   charPress("shift",false,()=>{

let communes = document.getElementsByClassName('select2-chosen')
let theCase = document.querySelector('#address1')
if (communes.length > 1 && theCase) {
  let communeValue = communes[1].innerText
  theCase.value = normalizeCommune(communeValue)
}

})





  
  
 






  





document.addEventListener('DOMContentLoaded', () => {
  startAutoRun(500)
})
