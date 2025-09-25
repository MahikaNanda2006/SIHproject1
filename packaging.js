// Get username from URL
const params = new URLSearchParams(window.location.search);
const username = params.get('username') || 'Packaging';
document.getElementById('username-display').textContent = username;

// Show Menu
function showMenu() {
    document.getElementById("menu-section").classList.remove("hidden");
    document.getElementById("package-section").classList.add("hidden");
}

// Show Package Form
function showPackageForm() {
    document.getElementById("package-section").classList.remove("hidden");
    document.getElementById("menu-section").classList.add("hidden");
}

// Submit package
function submitPackage() {
    const masterId = document.getElementById("masterId").value.trim();
    const childReport = document.getElementById("childReport").files[0];

    if (!masterId || !childReport) {
        alert("Please enter the master ID and upload the PDF report.");
        return;
    }

    // Generate child package ID
    const randomPart = Math.floor(10000 + Math.random() * 90000); // 5 random digits
    const childId = masterId.slice(0, 5) + randomPart;

    // Simulate PDF URL for QR code (in a real app, you would upload the PDF and get the URL)
    const pdfUrl = URL.createObjectURL(childReport);

    // Generate QR code linking to PDF
    const qrContainer = document.getElementById("generatedQR");
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text: pdfUrl,
        width: 150,
        height: 150
    });

    const resultDiv = document.getElementById("packageResult");
    resultDiv.textContent = `Child package created ✅ ID: ${childId}`;
    resultDiv.classList.remove("hidden");

    console.log("Packaging submitted", { username, masterId, childId, childReport, pdfUrl });
}
