let chart;

// ================= CHECK OVERLOAD =================
function checkOverload() {

    // INPUTS
    let work = parseInt(document.getElementById("workHours").value);
    let home = parseInt(document.getElementById("homeHours").value);
    let stress = parseInt(document.getElementById("stressLevel").value);

    // ✅ VALIDATION
    if (isNaN(work) || isNaN(home) || isNaN(stress)) {
        alert("Please enter all values!");
        return;
    }

    if (work < 0 || home < 0 || stress < 0) {
        alert("Values cannot be negative!");
        return;
    }

    // ✅ SAVE TO LOCAL STORAGE
    localStorage.setItem("work", work);
    localStorage.setItem("home", home);
    localStorage.setItem("stress", stress);

    let total = work + home;

    // 🎯 SCORE
    let score = (work * 0.5) + (home * 0.3) + (stress * 2);

    // STATUS
    let status = "";
    let color = "";
    let suggestion = "";

    if (score > 25) {
        status = "🚨 High Workload Detected";
        color = "#ff4d4d";
        suggestion = "Your workload is significantly high. Reduce working hours and take proper rest.";
    } 
    else if (score >= 15) {
        status = "⚠ Moderate Workload";
        color = "#ffaa00";
        suggestion = "You are experiencing moderate stress. Try better time management and short breaks.";
    } 
    else {
        status = "✅ Balanced Workload";
        color = "#00ff99";
        suggestion = "Your workload is well balanced. Maintain this routine.";
    }

    // SWITCH SCREEN
    document.getElementById("inputScreen").classList.remove("active");
    document.getElementById("resultScreen").classList.add("active");

    // DISPLAY RESULT
    document.getElementById("resultText").innerHTML = `
   <h2 class="shimmer-text bounce-text glow-text">
📊 Workload Analysis Report
</h2>
    <p><b>Total Workload:</b> ${total} hrs/day</p>
    <p><b>Stress Level:</b> ${stress}/10</p>

    <p style="color:${color}; font-weight:bold;">
        ${status}
    </p>

    <p>${suggestion}</p>
    `;

    // 📊 GRAPH
    const ctx = document.getElementById('myChart').getContext('2d');

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'bar',   // 🔥 changed to bar (clear visualization)
        data: {
            labels: ['Work Hours', 'Home Work', 'Stress (x2)'],
            datasets: [{
                label: "Load Distribution",
                data: [work, home, stress * 2],
                backgroundColor: ["#00f2ff", "#43e97b", "#ff4d4d"]
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: { color: "white" }
                }
            },
            scales: {
                x: {
                    ticks: { color: "white" }
                },
                y: {
                    ticks: { color: "white" }
                }
            }
        }
    });
}


// ================= BACK BUTTON =================
function goBack() {

    document.getElementById("resultScreen").classList.remove("active");
    document.getElementById("inputScreen").classList.add("active");

    // ✅ CLEAR INPUT
    document.getElementById("workHours").value = "";
    document.getElementById("homeHours").value = "";
    document.getElementById("stressLevel").value = "";

    // ✅ CLEAR LOCAL STORAGE (IMPORTANT)
    localStorage.removeItem("work");
    localStorage.removeItem("home");
    localStorage.removeItem("stress");

    // CLEAR RESULT
    document.getElementById("resultText").innerHTML = "";

    // RESET CHART
    if (chart) {
        chart.destroy();
        chart = null;
    }

    window.scrollTo(0, 0);
}

// ================= LOAD =================
window.onload = function() {
    document.getElementById("workHours").value = localStorage.getItem("work") || "";
    document.getElementById("homeHours").value = localStorage.getItem("home") || "";
    document.getElementById("stressLevel").value = localStorage.getItem("stress") || "";
};