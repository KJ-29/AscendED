/* ==========================================
   CDC ANALYTICS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadAnalytics();
    loadDepartmentAnalytics();
    loadResumeCompletion();
    loadMentorWorkload();
    loadTopCompanies();
    loadRecentInsights();
    loadPlacementAnalytics();
    loadPlacementTrend();

    // Placement trend filter
    const trendFilter = document.getElementById("placementTrendFilter");

    if (trendFilter) {
        trendFilter.addEventListener("change", loadPlacementTrend);
    }

    // Download report button
    const downloadReport = document.getElementById("downloadReport");

    if (downloadReport) {
        downloadReport.addEventListener("click", downloadAnalyticsReport);
    }

    // Export report button
    const exportReport = document.getElementById("exportReport");

    if (exportReport) {
        exportReport.addEventListener("click", downloadAnalyticsReport);
    }

});


/* ==========================================
   DASHBOARD SUMMARY
========================================== */

async function loadAnalytics() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/dashboard"
        );

        if (!response.ok) {
            throw new Error("Dashboard analytics failed");
        }

        const data = await response.json();

        setText("totalStudents", data.totalStudents);
        setText("totalMentors", data.totalMentors);
        setText("totalOpportunities", data.totalOpportunities);

        setText(
            "averageReadiness",
            (data.averageReadiness ?? 0) + "%"
        );

        setText(
            "assignedStudents",
            data.assignedStudents
        );

        setText(
            "unassignedStudents",
            data.unassignedStudents
        );

    } catch (error) {

        console.error(
            "Dashboard Analytics Error:",
            error
        );

        showError(
            [
                "totalStudents",
                "totalMentors",
                "totalOpportunities",
                "averageReadiness",
                "assignedStudents",
                "unassignedStudents"
            ],
            "—"
        );
    }
}


/* ==========================================
   DEPARTMENT PERFORMANCE
========================================== */

async function loadDepartmentAnalytics() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/departments"
        );

        if (!response.ok) {
            throw new Error("Department analytics failed");
        }

        const data = await response.json();

        const container =
            document.getElementById("departmentPerformance");

        if (!container) return;

        container.innerHTML = "";

        if (!data || data.length === 0) {

            container.innerHTML =
                "<p>No department data available.</p>";

            return;
        }

        data.forEach(item => {

            const div =
                document.createElement("div");

            div.className = "analytics-row";

            div.innerHTML = `
                <span>${item.department || "Unknown"}</span>
                <strong>${item.students || 0}</strong>
            `;

            container.appendChild(div);
        });

    } catch (error) {

        console.error(
            "Department Analytics Error:",
            error
        );

        showContainerError(
            "departmentPerformance"
        );
    }
}


/* ==========================================
   RESUME COMPLETION
========================================== */

async function loadResumeCompletion() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/resume-completion"
        );

        if (!response.ok) {
            throw new Error("Resume completion failed");
        }

        const data = await response.json();

        const tbody =
            document.getElementById("resumeCompletionBody");

        if (!tbody) return;

        tbody.innerHTML = "";

        if (!data || data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="3">
                        No resume data available.
                    </td>
                </tr>
            `;

            return;
        }

        data.forEach(item => {

            const row =
                document.createElement("tr");

            row.innerHTML = `
                <td>${item.department || "Unknown"}</td>
                <td>${item.completed ?? 0}%</td>
                <td>${item.pending ?? 0}%</td>
            `;

            tbody.appendChild(row);
        });

    } catch (error) {

        console.error(
            "Resume Completion Error:",
            error
        );

        const tbody =
            document.getElementById(
                "resumeCompletionBody"
            );

        if (tbody) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="3">
                        Unable to load resume data.
                    </td>
                </tr>
            `;
        }
    }
}


/* ==========================================
   MENTOR WORKLOAD
========================================== */

async function loadMentorWorkload() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/mentor-workload"
        );

        if (!response.ok) {
            throw new Error("Mentor workload failed");
        }

        const data = await response.json();

        const tbody =
            document.getElementById(
                "mentorWorkloadBody"
            );

        if (!tbody) return;

        tbody.innerHTML = "";

        if (!data || data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="2">
                        No mentor data available.
                    </td>
                </tr>
            `;

            return;
        }

        data.forEach(item => {

            const row =
                document.createElement("tr");

            row.innerHTML = `
                <td>${item.mentor || "Unknown"}</td>
                <td>${item.students || 0}</td>
            `;

            tbody.appendChild(row);
        });

    } catch (error) {

        console.error(
            "Mentor Workload Error:",
            error
        );

        const tbody =
            document.getElementById(
                "mentorWorkloadBody"
            );

        if (tbody) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="2">
                        Unable to load mentor data.
                    </td>
                </tr>
            `;
        }
    }
}


/* ==========================================
   TOP COMPANIES
========================================== */

async function loadTopCompanies() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/top-companies"
        );

        if (!response.ok) {
            throw new Error("Top companies failed");
        }

        const data = await response.json();

        const tbody =
            document.getElementById(
                "topCompaniesBody"
            );

        if (!tbody) return;

        tbody.innerHTML = "";

        if (!data || data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="2">
                        No company application data available.
                    </td>
                </tr>
            `;

            return;
        }

        data.slice(0, 5).forEach(item => {

            const row =
                document.createElement("tr");

            row.innerHTML = `
                <td>${item.company || "Unknown"}</td>
                <td>${item.applications || 0}</td>
            `;

            tbody.appendChild(row);
        });

    } catch (error) {

        console.error(
            "Top Companies Error:",
            error
        );

        const tbody =
            document.getElementById(
                "topCompaniesBody"
            );

        if (tbody) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="2">
                        Unable to load company data.
                    </td>
                </tr>
            `;
        }
    }
}


/* ==========================================
   RECENT INSIGHTS
========================================== */

async function loadRecentInsights() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/insights"
        );

        if (!response.ok) {
            throw new Error("Insights failed");
        }

        const data = await response.json();

        const container =
            document.getElementById(
                "recentInsights"
            );

        if (!container) return;

        container.innerHTML = "";

        if (!data || data.length === 0) {

            container.innerHTML =
                "<p>No insights available.</p>";

            return;
        }

        data.forEach(insight => {

            const item =
                document.createElement("div");

            item.className = "insight-item";

            item.innerHTML = `
                <h3>${insight.title || "Insight"}</h3>
                <p>${insight.message || ""}</p>
            `;

            container.appendChild(item);
        });

    } catch (error) {

        console.error(
            "Insights Error:",
            error
        );

        const container =
            document.getElementById(
                "recentInsights"
            );

        if (container) {

            container.innerHTML =
                "<p>Unable to load insights.</p>";
        }
    }
}


/* ==========================================
   PLACEMENT KPI
========================================== */

async function loadPlacementAnalytics() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/placement"
        );

        if (!response.ok) {
            throw new Error(
                "Placement analytics failed"
            );
        }

        const data = await response.json();

        setText(
            "placementRate",
            (data.placementRate ?? 0) + "%"
        );

        setText(
            "averagePackage",
            "₹" + (data.averagePackage ?? 0) + " LPA"
        );

        setText(
            "highestPackage",
            "₹" + (data.highestPackage ?? 0) + " LPA"
        );

        setText(
            "companiesVisited",
            data.companiesVisited ?? 0
        );

    } catch (error) {

        console.error(
            "Placement Analytics Error:",
            error
        );

        showError(
            [
                "placementRate",
                "averagePackage",
                "highestPackage",
                "companiesVisited"
            ],
            "—"
        );
    }
}


/* ==========================================
   PLACEMENT TREND
========================================== */

async function loadPlacementTrend() {

    try {

        const response = await fetch(
            "http://localhost:8080/analytics/placement-trend"
        );

        if (!response.ok) {
            throw new Error(
                "Placement trend failed"
            );
        }

        const data = await response.json();

        const container =
            document.getElementById(
                "placementTrend"
            );

        if (!container) return;

        container.innerHTML = "";

        if (!data || data.length === 0) {

            container.innerHTML =
                "<p>No placement data available.</p>";

            return;
        }

        const filter =
            document.getElementById(
                "placementTrendFilter"
            );

        const months =
            filter ? parseInt(filter.value) : 6;

        const filteredData =
            data.slice(-months);


        const table =
            document.createElement("table");

        table.innerHTML = `
            <thead>
                <tr>
                    <th>Month</th>
                    <th>Placements</th>
                </tr>
            </thead>

            <tbody></tbody>
        `;


        const tbody =
            table.querySelector("tbody");


        filteredData.forEach(item => {

            const row =
                document.createElement("tr");

            row.innerHTML = `
                <td>${formatMonth(item.month)}</td>
                <td>${item.placements || 0}</td>
            `;

            tbody.appendChild(row);
        });


        container.appendChild(table);

    } catch (error) {

        console.error(
            "Placement Trend Error:",
            error
        );

        showContainerError(
            "placementTrend"
        );
    }
}


/* ==========================================
   DOWNLOAD / EXPORT REPORT
========================================== */

async function downloadAnalyticsReport() {

    try {

        const response = await fetch(
            "http://localhost:8080/reports/generate",
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error(
                "Report generation failed"
            );
        }

        const report =
            await response.json();

        if (!report.id) {
            throw new Error(
                "Report ID not received"
            );
        }

        const downloadResponse =
            await fetch(
                `http://localhost:8080/reports/download/${report.id}`
            );

        if (!downloadResponse.ok) {
            throw new Error(
                "Report download failed"
            );
        }

        const blob =
            await downloadResponse.blob();

        const url =
            window.URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            `AscendED_Analytics_Report_${report.id}.txt`;

        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);

    } catch (error) {

        console.error(
            "Analytics Report Error:",
            error
        );

        alert(
            "Unable to generate analytics report."
        );
    }
}


/* ==========================================
   HELPER FUNCTIONS
========================================== */

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value ?? "0";
    }
}


function showError(ids, value) {

    ids.forEach(id => {

        const element =
            document.getElementById(id);

        if (element) {

            element.textContent =
                value;
        }
    });
}


function showContainerError(id) {

    const container =
        document.getElementById(id);

    if (container) {

        container.innerHTML =
            "<p>Unable to load data.</p>";
    }
}


function formatMonth(month) {

    if (!month) {
        return "-";
    }

    const parts =
        month.split("-");

    if (parts.length !== 2) {
        return month;
    }

    const year =
        parts[0];

    const monthNumber =
        parseInt(parts[1]);

    const names = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec"
    ];

    return (
        names[monthNumber - 1] +
        " " +
        year
    );
}