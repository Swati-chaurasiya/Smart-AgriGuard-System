// ======================================
// AgriGuard Smart System
// JavaScript Part 1
// ======================================

// Welcome Message

window.onload = function () {

    alert("🌾 Welcome to AgriGuard Smart System");

    updateDateTime();

    setInterval(updateDateTime,1000);

};


// Current Date & Time

function updateDateTime(){

    let now = new Date();

    let date = now.toLocaleDateString();

    let time = now.toLocaleTimeString();

    let dateBox = document.getElementById("date");

    let timeBox = document.getElementById("time");

    if(dateBox){

        dateBox.innerHTML = date;

    }

    if(timeBox){

        timeBox.innerHTML = time;

    }

}


// Voice Alert

function voiceAlert(){

    let speech = new SpeechSynthesisUtterance();

    speech.text = "Warning! Unauthorized person detected at farm entrance.";

    speech.volume = 1;

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

}

// ======================================
// AgriGuard Smart System
// JavaScript Part 2
// ======================================


// RFID Verification

function verifyRFID(cardID){

    let validCards = [

        "AG001",

        "AG002",

        "AG003"

    ];

    if(validCards.includes(cardID)){

        updateStatus("AUTHORIZED ENTRY","green");

        addHistory(cardID,"Authorized");

    }

    else{

        updateStatus("UNAUTHORIZED ENTRY","red");

        voiceAlert();

        addHistory(cardID,"Unauthorized");

    }

}



// Update Dashboard Status

function updateStatus(message,color){

    let status = document.getElementById("status");

    if(status){

        status.innerHTML = message;

        status.style.color = color;

    }

}



// Event History

function addHistory(card,status){

    let table = document.getElementById("historyTable");

    if(!table){

        return;

    }

    let row = table.insertRow(-1);

    let time = new Date().toLocaleTimeString();

    row.insertCell(0).innerHTML = card;

    row.insertCell(1).innerHTML = status;

    row.insertCell(2).innerHTML = time;

}



// Demo Buttons

function demoAuthorized(){

    verifyRFID("AG001");

}


function demoUnauthorized(){

    verifyRFID("XYZ999");

}

// ======================================
// AgriGuard Smart System
// JavaScript Part 3
// ======================================


// Smart Night Mode

function enableNightMode(){

    document.body.style.background = "#1b1b1b";

    document.body.style.color = "white";

}

function disableNightMode(){

    document.body.style.background = "#eef8ee";

    document.body.style.color = "#333";

}



// IR Sensor Status

function sensorDetected(){

    updateStatus("PERSON DETECTED", "orange");

}

function sensorClear(){

    updateStatus("NO PERSON DETECTED", "green");

}



// LED Status

function ledON(){

    let led = document.getElementById("ledStatus");

    if(led){

        led.innerHTML = "ON";

        led.style.color = "green";

    }

}

function ledOFF(){

    let led = document.getElementById("ledStatus");

    if(led){

        led.innerHTML = "OFF";

        led.style.color = "red";

    }

}



// Buzzer Status

function buzzerON(){

    let buzzer = document.getElementById("buzzerStatus");

    if(buzzer){

        buzzer.innerHTML = "ON";

        buzzer.style.color = "red";

    }

}

function buzzerOFF(){

    let buzzer = document.getElementById("buzzerStatus");

    if(buzzer){

        buzzer.innerHTML = "OFF";

        buzzer.style.color = "green";

    }

}



// Demo Alert

function demoAlert(){

    sensorDetected();

    demoUnauthorized();

    ledON();

    buzzerON();

}



// Reset Demo

function resetSystem(){

    updateStatus("SYSTEM SAFE", "green");

    sensorClear();

    ledOFF();

    buzzerOFF();

}



// Project Loaded

console.log("AgriGuard Smart System Loaded Successfully");

// ======================================
// Login Functions
// ======================================

// Show / Hide Password

function showPassword() {

    let password = document.getElementById("password");

    if (password.type === "password") {

        password.type = "text";

    } else {

        password.type = "password";

    }

}


// Login Validation

function loginUser(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;

    let password = document.getElementById("password").value;


    if (username === "farmer" && password === "1234") {

        alert("✅ Login Successful");

        window.location.href = "dashboard.html";

    }

    else {

        alert("❌ Invalid Username or Password");

    }

}

// ======================================
// Registration Functions
// ======================================

function showRegisterPassword() {

    let pass = document.getElementById("regpassword");

    let confirm = document.getElementById("confirmpassword");

    if (pass.type === "password") {

        pass.type = "text";
        confirm.type = "text";

    } else {

        pass.type = "password";
        confirm.type = "password";

    }

}


function registerUser(event) {

    event.preventDefault();

    let fullname = document.getElementById("fullname").value;

    let mobile = document.getElementById("mobile").value;

    let email = document.getElementById("email").value;

    let farm = document.getElementById("farmname").value;

    let village = document.getElementById("village").value;

    let district = document.getElementById("district").value;

    let state = document.getElementById("state").value;

    let rfid = document.getElementById("rfid").value;

    let password = document.getElementById("regpassword").value;

    let confirm = document.getElementById("confirmpassword").value;


    if (password !== confirm) {

        alert("❌ Passwords do not match.");

        return;

    }

    alert("✅ Registration Successful!");

    window.location.href = "login.html";

}

// ======================================
// Dashboard Functions
// ======================================

// Alert Counter

let alertCount = 0;


// Authorized Entry

function demoAuthorized() {

    document.getElementById("sensorStatus").innerHTML = "Person Detected";

    document.getElementById("status").innerHTML = "AUTHORIZED";

    document.getElementById("status").style.color = "green";

    document.getElementById("ledStatus").innerHTML = "ON";

    document.getElementById("ledStatus").style.color = "green";

    document.getElementById("buzzerStatus").innerHTML = "OFF";

    document.getElementById("buzzerStatus").style.color = "red";

}


// Unauthorized Entry

function demoAlert() {

    alertCount++;

    document.getElementById("sensorStatus").innerHTML = "Intruder Detected";

    document.getElementById("status").innerHTML = "UNAUTHORIZED";

    document.getElementById("status").style.color = "red";

    document.getElementById("ledStatus").innerHTML = "ON";

    document.getElementById("ledStatus").style.color = "green";

    document.getElementById("buzzerStatus").innerHTML = "ON";

    document.getElementById("buzzerStatus").style.color = "red";

    voiceAlert();

    addHistory("Unknown", "Unauthorized");

    alert("🚨 Unauthorized Entry Detected!");

}


// Reset

function resetSystem() {

    document.getElementById("sensorStatus").innerHTML = "Waiting...";

    document.getElementById("status").innerHTML = "SAFE";

    document.getElementById("status").style.color = "green";

    document.getElementById("ledStatus").innerHTML = "OFF";

    document.getElementById("ledStatus").style.color = "red";

    document.getElementById("buzzerStatus").innerHTML = "OFF";

    document.getElementById("buzzerStatus").style.color = "red";

}


// Auto Night Mode

function autoNightMode() {

    let hour = new Date().getHours();

    if (hour >= 18 || hour <= 6) {

        document.body.style.background = "#1b1b1b";

        document.body.style.color = "white";

    }

}

autoNightMode();

console.log("Dashboard Ready");

// ======================================
// History Page Functions
// ======================================


// Search History

function searchHistory() {

    let input = document.getElementById("searchBox");

    let filter = input.value.toUpperCase();

    let table = document.getElementById("historyTable");

    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {

        let txt = tr[i].textContent || tr[i].innerText;

        if (txt.toUpperCase().indexOf(filter) > -1) {

            tr[i].style.display = "";

        }

        else {

            tr[i].style.display = "none";

        }

    }

}



// Clear History

function clearHistory() {

    let table = document.getElementById("historyTable");

    while (table.rows.length > 1) {

        table.deleteRow(1);

    }

    document.getElementById("authorizedCount").innerHTML = 0;

    document.getElementById("unauthorizedCount").innerHTML = 0;

    alert("History Cleared Successfully");

}



// Download Report

function downloadHistory() {

    alert("Download Started");

}



// Update Counts

function updateHistoryCount() {

    let table = document.getElementById("historyTable");

    let rows = table.rows;

    let auth = 0;

    let unauth = 0;

    for (let i = 1; i < rows.length; i++) {

        let status = rows[i].cells[1].innerHTML;

        if (status.includes("Authorized")) {

            auth++;

        }

        else {

            unauth++;

        }

    }

    document.getElementById("authorizedCount").innerHTML = auth;

    document.getElementById("unauthorizedCount").innerHTML = unauth;

}



window.onload = function () {

    if (document.getElementById("historyTable")) {

        updateHistoryCount();

    }

};

// ======================================
// Profile Functions
// ======================================

// Edit Profile

function editProfile() {

    let name = prompt("Enter Farmer Name:");

    if (name != null && name != "") {

        document.getElementById("farmerName").innerHTML = name;

    }

}


// Save Profile

function saveProfile() {

    alert("✅ Profile Saved Successfully");

}


// Load Profile

function loadProfile() {

    console.log("Profile Loaded");

}

// ======================================
// Settings Functions
// ======================================

// Language Change

function changeLanguage() {

    let language = document.getElementById("language").value;

    alert("Language changed to: " + language);

}


// Notification Toggle

function toggleNotification() {

    alert("Notification setting updated.");

}


// Save Settings

function saveSettings() {

    alert("✅ Settings Saved Successfully.");

}


// Logout

function logoutUser() {

    let confirmLogout = confirm("Are you want to logout?");

    if (confirmLogout) {

        window.location.href = "login.html";

    }

}

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        alert("Login Successful");

        window.location.href = "dashboard.html";

    } else {

        alert("Invalid Username or Password");

    }

}