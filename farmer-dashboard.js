// Get username from URL
const params = new URLSearchParams(window.location.search);
const username = params.get('username') || 'Farmer';
document.getElementById('username-display').textContent = username;

// Show Menu section
function showMenu() {
    document.getElementById("menu-section").classList.remove("hidden");
    document.getElementById("log-delivery-section").classList.add("hidden");
}

// Show Log New Delivery section
function showLogDelivery() {
    document.getElementById("log-delivery-section").classList.remove("hidden");
    document.getElementById("menu-section").classList.add("hidden");
}

// Submit delivery form
function submitDelivery() {
    const cropName = document.getElementById("cropName").value.trim();
    const cropWeight = document.getElementById("cropWeight").value.trim();
    const cropPhoto = document.getElementById("cropPhoto").files[0];
    const geotag = document.getElementById("geotag").value;

    //if (!cropName || !cropWeight || !cropPhoto) {
      //  alert("Please fill all fields and upload a photo.");
        //return;
    //}

    // For prototype, log to console
    console.log("New delivery submitted", { username, cropName, cropWeight, cropPhoto, geotag });

    const resultDiv = document.getElementById("deliveryResult");
    resultDiv.textContent = "Delivery logged ✅";
    resultDiv.classList.remove("hidden");

    // Optional: clear form after submission
    document.getElementById("cropName").value = "";
    document.getElementById("cropWeight").value = "";
    document.getElementById("cropPhoto").value = "";
}
