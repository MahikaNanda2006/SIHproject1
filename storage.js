// Get username from URL
const params = new URLSearchParams(window.location.search);
const username = params.get('username') || 'Storage';
document.getElementById('username-display').textContent = username;

// Show Menu
function showMenu() {
    document.getElementById("menu-section").classList.remove("hidden");
    document.getElementById("log-delivery-section").classList.add("hidden");
}

// Show Log Delivery
function showLogDelivery() {
    document.getElementById("log-delivery-section").classList.remove("hidden");
    document.getElementById("menu-section").classList.add("hidden");
}

// Submit delivery
function submitDelivery() {
    const batchId = document.getElementById("batchId").value.trim();
    const weight = document.getElementById("weight").value.trim();
    const expiryDate = document.getElementById("expiryDate").value;

    if (!batchId || !weight || !expiryDate) {
        alert("Please fill all fields.");
        return;
    }

    console.log("Storage delivery logged", { username, batchId, weight, expiryDate });

    const resultDiv = document.getElementById("deliveryResult");
    resultDiv.textContent = "Delivery logged ✅ Redirecting to Packaging...";
    resultDiv.classList.remove("hidden");

    // Redirect to packaging.html after 2 seconds
    setTimeout(() => {
        window.location.href = "packaging.html";
    }, 2000);
}
