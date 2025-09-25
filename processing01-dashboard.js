// Get username from URL
const params = new URLSearchParams(window.location.search);
const username = params.get('username') || 'Processing01';
document.getElementById('username-display').textContent = username;

let step1Completed = false;

// Show Menu
function showMenu() {
    document.getElementById("menu-section").classList.remove("hidden");
    document.getElementById("step1-section").classList.add("hidden");
    document.getElementById("step2-section").classList.add("hidden");
}

// Show Step 1
function showStep1() {
    document.getElementById("step1-section").classList.remove("hidden");
    document.getElementById("menu-section").classList.add("hidden");
    document.getElementById("step2-section").classList.add("hidden");
}

// Show Step 2
function showStep2() {
    if (!step1Completed) {
        alert("Please complete Step 1 before processing Step 2.");
        return;
    }
    document.getElementById("step2-section").classList.remove("hidden");
    document.getElementById("menu-section").classList.add("hidden");
    document.getElementById("step1-section").classList.add("hidden");
}

// Submit Step 1
function submitStep1() {
    const qrInput = document.getElementById("qrInput").value.trim();
    const batchId = document.getElementById("batchId").value.trim();
    const weightStep1 = document.getElementById("weightStep1").value.trim();
    const receivedTime = document.getElementById("receivedTime").value;

    if (!qrInput || !batchId || !weightStep1 || !receivedTime) {
        alert("Please fill all fields.");
        return;
    }

    step1Completed = true;

    // Generate QR code for the batch
    const qrCodeId = Math.floor(10000000 + Math.random() * 90000000).toString();
    const qrContainer = document.getElementById("generatedQR");
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text: qrCodeId,
        width: 150,
        height: 150
    });

    const resultDiv = document.getElementById("step1Result");
    resultDiv.textContent = `Step 1 complete ✅ QR generated: ${qrCodeId}`;
    resultDiv.classList.remove("hidden");

    console.log("Step 1 submitted", { username, qrInput, batchId, weightStep1, receivedTime, qrCodeId });
}

// Submit Step 2
function submitStep2() {
    const weightStep2 = document.getElementById("weightStep2").value.trim();
    const processReport = document.getElementById("processReport").files[0];
    const processTime = document.getElementById("processTime").value;

    if (!weightStep2 || !processReport || !processTime) {
        alert("Please fill all fields and upload the PDF report.");
        return;
    }

    // Generate new QR for processed batch
    const processedQrId = Math.floor(10000000 + Math.random() * 90000000).toString();
    const qrContainer2 = document.getElementById("generatedQR2");
    qrContainer2.innerHTML = "";
    new QRCode(qrContainer2, {
        text: processedQrId,
        width: 150,
        height: 150
    });

    const resultDiv2 = document.getElementById("step2Result");
    resultDiv2.textContent = `Step 2 complete ✅ QR generated: ${processedQrId}`;
    resultDiv2.classList.remove("hidden");

    console.log("Step 2 submitted", { username, weightStep2, processReport, processTime, processedQrId });
}
