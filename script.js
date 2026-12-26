// HTML
let language = document.querySelector("#language")
const hour12 = document.querySelector("#hour12")
const hour24 = document.querySelector("#hour24")
const timeAndDate = document.querySelector("#TimeAndDate")
const time = document.querySelector("#Time")
const date = document.querySelector("#Date")
const HTML = document.querySelector("#html")
const timeText = document.querySelector("#timeText")
const dateText = document.querySelector("#dateText")
const hourSelect = document.querySelector("#hour")
const settings = document.querySelector("#settings")
const timeTitle = document.querySelector("#timeTitle")
const dateTitle = document.querySelector("#dateTitle")
const timeMSG = document.querySelector("#timeMessage")
const dateMSG = document.querySelector("#dateMessage")
const developmentBy = document.querySelector("#by")
const copyBtn = document.querySelector("#copyBtn")
const openBtn = document.querySelector("#openBtn")
const summary = document.querySelector("summary")
const dateSection = document.querySelector(".dateSection")
const timeSection = document.querySelector(".timeSection")

let Time = new Date()
let hour = Time.getHours()
let month = Time.getMonth()

function changeLanguage(){
    if (language.value === "en"){
        hour12.textContent = "hour 12"
        hour24.textContent = "hour 24"
        timeAndDate.textContent = "Time And Date"
        time.textContent = "Time"
        date.textContent= "Date"
        timeTitle.textContent = "Time"
        dateTitle.textContent= "Date"
        openBtn.textContent = "Open Link"
        copyBtn.textContent = "Copy Link"
        summary.textContent = "More Apps"
        developmentBy.textContent= "Development By Ali Asgharian ❤️"
        HTML.lang = "en"
        HTML.dir = "ltr"

        // Messages (english)
        if (hour >= 6 && hour < 12){
            timeMSG.textContent = "Good Morning ❤️"
        }
        else if (hour >= 12 && hour < 18){
            timeMSG.textContent = "Good Afternoon ❤️"
        }else {
            timeMSG.textContent = "Good Night ❤️"
        }

        if (month >= 2 && month <= 4){
            dateMSG.textContent = "Happy Spring ❤️"
        }
        else if (month >= 5 && month <= 7){
            dateMSG.textContent = "Happy Summer ❤️"
        }
        else if (month >= 8 && month <= 10){
            dateMSG.textContent = "Happy Autumn ❤️"
        }else {
            dateMSG.textContent = "Happy Winter ❤️"
        }
    } else {
        hour12.textContent = "12 ساعته"
        hour24.textContent = "24 ساعته"
        timeAndDate.textContent = "زمان و تاریخ"
        time.textContent = "زمان"
        date.textContent = "تاریخ"
        timeTitle.textContent = "زمان"
        dateTitle.textContent = "تاریخ"
        openBtn.textContent = "باز کردن لینک"
        copyBtn.textContent = "کپی لینک"
        summary.textContent = "برنامه های دیگر"
        developmentBy.textContent = "ساخته شده توسط علی اصغریان ❤️"
        HTML.lang = "fa"
        HTML.dir = "rtl"

        // Messages (persian)
        if (hour >= 6 && hour < 12){
            timeMSG.textContent = "صبح بخیر ❤️"
        }
        else if (hour >= 12 && hour < 18){
            timeMSG.textContent = "بعد از ظهر بخیر ❤️"
        }else {
            timeMSG.textContent = "شب بخیر ❤️"
        }

        if (month >= 2 && month <= 4){
            dateMSG.textContent = "بهار دل انگیزی داشته باشی ❤️"
        }
        else if (month >= 5 && month <= 7){
            dateMSG.textContent = "تابستان گرم و شادی داشته باشی ❤️"
        }
        else if (month >= 8 && month <= 10){
            dateMSG.textContent = "پاییز قشنگی داشته باشی ❤️"
        }else {
            dateMSG.textContent = "زمستان سرد و شیرینی داشته باشی ❤️"
        }
    }
}

function clock() {
    Time = new Date()
    hour = Time.getHours()
    month = Time.getMonth()

    let timeLanguage = language.value === "en" ? "en-GB" : "fa-IR"
    let selectHour = hourSelect.value === "12"

    timeText.textContent = Time.toLocaleTimeString(timeLanguage, {hour12 : selectHour})
    dateText.textContent = Time.toLocaleDateString(timeLanguage)

    if (settings.value === "timeAndDate"){
        hourSelect.style.display = "inline-block"
        timeSection.style.display = "flex"
        dateSection.style.display = "flex"
    }
    else if (settings.value === "time") {
        hourSelect.style.display = "inline-block"
        timeSection.style.display = "flex"
        dateSection.style.display = "none"
    }
    else {
        hourSelect.style.display = "none"
        timeSection.style.display = "none"
        dateSection.style.display = "flex"
    }
}
function saveSettings(){
    localStorage.setItem("language", language.value)
    localStorage.setItem("hour", hourSelect.value)
    localStorage.setItem("settings", settings.value)
}
function localSettings(){
    language.value = localStorage.getItem("language") || "fa"
    hourSelect.value = localStorage.getItem("hour") || "24"
    settings.value = localStorage.getItem("settings") || "timeAndDate"
}

hourSelect.addEventListener("change", function() {
    clock()
    saveSettings()
})
settings.addEventListener("change", function() {
    clock() 
    saveSettings()
})
language.addEventListener("change", function() {
    saveSettings()
    changeLanguage()
    clock()
})

// More apps
openBtn.addEventListener("click", function() {
    window.open("https://dcxbfv.github.io/mylinks", "_blank")
})
copyBtn.addEventListener("click", async function() { 
    try {
        await navigator.clipboard.writeText("https://dcxbfv.github.io/mylinks")
        alert("Copy successful! ✅")
    }
    catch (error){
        alert("Copy failed ❌")
    }
})

localSettings()
changeLanguage()
clock()
setInterval(clock, 1000)