const ctx = document.getElementById("attendanceChart");

new Chart(ctx, {
    type: "line",
    data: {
        labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
        datasets: [{
            label: "Attendance %",
            data: [92,95,90,97,94,96,98],
            borderColor: "#0d2b66",
            backgroundColor: "rgba(13,43,102,0.15)",
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 80,
                max: 100
            }
        }
    }
});