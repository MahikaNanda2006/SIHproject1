function nextStep(currentStep) {
    if (currentStep === 1) {
        const idNumber = document.getElementById("idNumber").value.trim();
        if (!idNumber) {
            alert("Please enter your Aadhar or Ration card number.");
            return;
        }
        document.getElementById("userName").textContent = "John Doe";
        document.getElementById("userLocation").textContent = "Kerala, India";
    }

    if (currentStep === 3) {
        const position = document.getElementById("position").value;
        if (!position) {
            alert("Please select your position.");
            return;
        }ś
        const usernameMap = {
            farmer: "F_" + Math.floor(Math.random() * 1000),
            collector: "C_" + Math.floor(Math.random() * 1000),
            processing01: "P1_" + Math.floor(Math.random() * 1000),
            processing02: "P2_" + Math.floor(Math.random() * 1000),
            packaging: "P_" + Math.floor(Math.random() * 1000),
            storage: "S_" + Math.floor(Math.random() * 1000),
        };
        document.getElementById("assignedUsername").textContent = usernameMap[position];
    }

    document.getElementById(`step-${currentStep}`).classList.add("hidden");
    document.getElementById(`step-${currentStep + 1}`).classList.remove("hidden");
}

function submitSignup() {
    const pass1 = document.getElementById("password1").value;
    const pass2 = document.getElementById("password2").value;

    if (!pass1 || !pass2) {
        alert("Please fill both password fields.");
        return;
    }
    if (pass1 !== pass2) {
        alert("Passwords do not match.");
        return;
    }

    const username = document.getElementById("assignedUsername").textContent;

    console.log("Signup complete!", {
        username,
        position: document.getElementById("position").value,
        password: pass1
    });

    // Determine redirect
    if (username.startsWith("F_")) {
        window.location.href = "farmer-dashboard.html?username=" + encodeURIComponent(username);
    } else {
        // Non-farmer → go to verification page
        const position = document.getElementById("position").value;
        window.location.href = `verification.html?username=${encodeURIComponent(username)}&position=${position}`;
    }
}

// Real-time username display for Step 3
const positionSelect = document.getElementById("position");
positionSelect.addEventListener("change", () => {
    const position = positionSelect.value;
    if (!position) {
        document.getElementById("assignedUsername").textContent = "[Username]";
        return;
    }
    const usernameMap = {
        farmer: "F_" + Math.floor(Math.random() * 1000),
        collector: "C_" + Math.floor(Math.random() * 1000),
        processing01: "P1_" + Math.floor(Math.random() * 1000),
        processing02: "P2_" + Math.floor(Math.random() * 1000),
        packaging: "P_" + Math.floor(Math.random() * 1000),
        storage: "S_" + Math.floor(Math.random() * 1000),
    };
    document.getElementById("assignedUsername").textContent = usernameMap[position];
});
