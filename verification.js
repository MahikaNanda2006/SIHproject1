// Get username and position from URL
const params = new URLSearchParams(window.location.search);
const username = params.get('username') || 'User';
const position = params.get('position') || '';
document.getElementById('username-display').textContent = username;

function submitVerification() {
    const certId = document.getElementById("certId").value.trim();
    const certPhoto = document.getElementById("certPhoto").files[0];

    if (!certId) {
        alert("Please enter your certificate ID.");
        return;
    }
    if (!certPhoto) {
        alert("Please upload a photo of your certificate.");
        return;
    }

    // Simulate verification (for demo purposes)
    const passed = Math.random() > 0.2; // 80% chance pass, 20% fail
    const resultDiv = document.getElementById("result");
    if (passed) {
        resultDiv.textContent = "Verified ✅";
        resultDiv.classList.remove("hidden");
        setTimeout(() => {
            let redirectPage = "";
            if (username.startsWith("C_")) redirectPage = "collector-dashboard.html";
            else if (username.startsWith("P1_")) redirectPage = "processing01-dashboard.html";
            else if (username.startsWith("P2_")) redirectPage = "processing02-dashboard.html";
            else if (username.startsWith("P_")) redirectPage = "packaging-dashboard.html";
            else if (username.startsWith("S_")) redirectPage = "storage-dashboard.html";
            if (redirectPage) window.location.href = redirectPage + "?username=" + encodeURIComponent(username);
        }, 2000);
    } else {
        resultDiv.textContent = "Verification failed ❌";
        resultDiv.classList.remove("hidden");
        setTimeout(() => {
            // Reset form to start
            document.getElementById("certId").value = "";
            document.getElementById("certPhoto").value = "";
            resultDiv.classList.add("hidden");
        }, 2000);
    }
}
