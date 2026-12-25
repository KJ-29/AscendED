document.addEventListener("DOMContentLoaded", () => {

    loadReports();

    const generateBtn = document.getElementById("generateReport");

    if (generateBtn) {
        generateBtn.addEventListener("click", generateReport);
    }

});

let allReports = [];


// =====================================
// LOAD REPORTS
// =====================================

async function loadReports() {

    try {

        const response = await fetch(
            "http://localhost:8080/reports/all"
        );

        if (!response.ok) {
            throw new Error("Failed to load reports");
        }

        allReports = await response.json();

        renderReports(allReports);
        updateReportSummary(allReports);
        renderRecentActivity(allReports);

    } catch (error) {

        console.error("Reports Error:", error);

        const body = document.getElementById("reportsBody");

        if (body) {
            body.innerHTML = `
                <tr>
                    <td colspan="7">
                        Unable to load reports.
                    </td>
                </tr>
            `;
        }
    }
}


// =====================================
// RENDER REPORT TABLE
// =====================================

function renderReports(reports) {

    const body = document.getElementById("reportsBody");

    if (!body) return;

    body.innerHTML = "";

    if (reports.length === 0) {

        body.innerHTML = `
            <tr>
                <td colspan="7">
                    No reports generated yet.
                </td>
            </tr>
        `;

        return;
    }


    reports.forEach(report => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ${report.reportName || "Career Development Report"}
            </td>

            <td>
                ${report.category || "Analytics"}
            </td>

            <td>
                ${report.generatedOn || "-"}
            </td>

            <td>
                ${report.format || "TXT"}
            </td>

            <td>
                <span class="status-badge ready">
                    ${report.status || "Ready"}
                </span>
            </td>

            <td>
                ${report.downloadCount || 0}
            </td>

            <td>

                <button
                    class="download-btn"
                    onclick="downloadReport(${report.id})">
                    Download
                </button>

            </td>
        `;

        body.appendChild(row);

    });
}


// =====================================
// UPDATE SUMMARY CARDS
// =====================================

function updateReportSummary(reports) {

    setText(
        "totalReports",
        reports.length
    );


    const readyReports = reports.filter(
        report =>
            !report.status ||
            report.status.toLowerCase() === "ready"
    ).length;

    setText(
        "readyReports",
        readyReports
    );


    const processingReports = reports.filter(
        report =>
            report.status &&
            report.status.toLowerCase() === "processing"
    ).length;

    setText(
        "processingReports",
        processingReports
    );


    const totalDownloads = reports.reduce(
        (total, report) =>
            total + (report.downloadCount || 0),
        0
    );

    setText(
        "totalDownloads",
        totalDownloads
    );
}


// =====================================
// GENERATE REPORT
// =====================================

async function generateReport() {

    const button =
        document.getElementById("generateReport");

    if (button) {
        button.disabled = true;
        button.textContent = "Generating...";
    }


    try {

        const response = await fetch(
            "http://localhost:8080/reports/generate",
            {
                method: "POST"
            }
        );


        if (!response.ok) {
            throw new Error("Failed to generate report");
        }


        await response.json();

        alert("Report generated successfully.");

        loadReports();


    } catch (error) {

        console.error("Generate Report Error:", error);

        alert("Unable to generate report.");

    } finally {

        if (button) {

            button.disabled = false;
            button.textContent = "Generate Report";

        }
    }
}


// =====================================
// DOWNLOAD REPORT
// =====================================

async function downloadReport(id) {

    try {

        const response = await fetch(
            `http://localhost:8080/reports/download/${id}`
        );


        if (!response.ok) {
            throw new Error("Failed to download report");
        }


        const blob = await response.blob();


        const url =
            window.URL.createObjectURL(blob);


        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            `AscendED_Report_${id}.txt`;


        document.body.appendChild(link);

        link.click();

        link.remove();

        window.URL.revokeObjectURL(url);


        // Refresh download count
        loadReports();


    } catch (error) {

        console.error("Download Error:", error);

        alert("Unable to download report.");

    }
}


// =====================================
// RECENT ACTIVITY
// =====================================

function renderRecentActivity(reports) {

    const container =
        document.getElementById("reportActivity");

    if (!container) return;


    container.innerHTML = "";


    if (reports.length === 0) {

        container.innerHTML =
            "<p>No recent report activity.</p>";

        return;
    }


    const recentReports =
        [...reports]
            .sort((a, b) =>
                new Date(b.generatedOn || 0) -
                new Date(a.generatedOn || 0)
            )
            .slice(0, 5);


    recentReports.forEach(report => {

        const item =
            document.createElement("div");

        item.className = "activity-item";


        item.innerHTML = `

            <div>

                <h4>
                    ${report.reportName || "Career Development Report"}
                </h4>

                <p>
                    ${report.category || "Analytics"} report generated
                </p>

            </div>

            <span>
                ${report.generatedOn || ""}
            </span>

        `;


        container.appendChild(item);

    });
}


// =====================================
// SEARCH
// =====================================

const searchInput =
    document.getElementById("searchReport");

if (searchInput) {

    searchInput.addEventListener("input", applyFilters);

}


// =====================================
// CATEGORY FILTER
// =====================================

const categoryFilter =
    document.getElementById("categoryFilter");

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        applyFilters
    );

}


// =====================================
// FILTER REPORTS
// =====================================

function applyFilters() {

    const search =
        document.getElementById("searchReport")
            ?.value
            .toLowerCase()
            .trim() || "";


    const category =
        document.getElementById("categoryFilter")
            ?.value || "All";


    const filtered =
        allReports.filter(report => {

            const name =
                (report.reportName || "")
                    .toLowerCase();


            const reportCategory =
                report.category || "";


            const matchesSearch =
                name.includes(search);


            const matchesCategory =
                category === "All" ||
                reportCategory === category;


            return matchesSearch &&
                   matchesCategory;

        });


    renderReports(filtered);

}


// =====================================
// HELPER
// =====================================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent = value;

    }
}