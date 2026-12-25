document.addEventListener("DOMContentLoaded", () => {

    loadAnnouncements();
    setupAnnouncementModal();

});

console.log("CDC ANNOUNCEMENTS JS LOADED");

document.addEventListener("DOMContentLoaded", () => {

    console.log("DOM LOADED");

    const newBtn = document.getElementById("newAnnouncementBtn");
    const modal = document.getElementById("announcementModal");

    console.log("New Button:", newBtn);
    console.log("Modal:", modal);

    if (newBtn && modal) {

        newBtn.addEventListener("click", () => {

            console.log("NEW ANNOUNCEMENT CLICKED");

            modal.classList.add("show");

        });

    } else {

        console.log("BUTTON OR MODAL NOT FOUND");

    }

});

let allAnnouncements = [];


/* ===============================
   LOAD ANNOUNCEMENTS
================================ */

async function loadAnnouncements() {

    try {

        const response = await fetch(
            "http://localhost:8080/announcements/all"
        );

        if (!response.ok) {
            throw new Error("Failed to load announcements");
        }

        allAnnouncements = await response.json();

        renderAnnouncements(allAnnouncements);
        updateAnnouncementSummary(allAnnouncements);
        renderRecentActivity(allAnnouncements);

    } catch (error) {

        console.error("Announcement Error:", error);

        const tableBody =
            document.getElementById("announcementTableBody");

        const activity =
            document.getElementById("announcementActivity");

        if (tableBody) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="6">
                        Unable to load announcements.
                    </td>
                </tr>
            `;
        }

        if (activity) {

            activity.innerHTML = `
                <p>Unable to load recent activity.</p>
            `;
        }
    }
}


/* ===============================
   RENDER ANNOUNCEMENTS
================================ */

function renderAnnouncements(announcements) {

    const tableBody =
        document.getElementById("announcementTableBody");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (announcements.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6">
                    No announcements found.
                </td>
            </tr>
        `;

        return;
    }

    announcements.forEach(announcement => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${announcement.title || "-"}</td>

            <td>
                ${announcement.department || "All Departments"}
            </td>

            <td>
                ${
                    announcement.year == 0 ||
                    announcement.year == "All"
                        ? "All Years"
                        : announcement.year
                }
            </td>

            <td>
                ${announcement.date || "-"}
            </td>

            <td>
                <span class="status-badge published">
                    Published
                </span>
            </td>

            <td>
                <button class="view-btn">
                    View
                </button>
            </td>
        `;

        row
            .querySelector(".view-btn")
            .addEventListener("click", () => {
                viewAnnouncement(announcement);
            });

        tableBody.appendChild(row);
    });
}


/* ===============================
   SUMMARY
================================ */

function updateAnnouncementSummary(announcements) {

    setText(
        "totalAnnouncements",
        announcements.length
    );

    setText(
        "publishedAnnouncements",
        announcements.length
    );

    const eligibleCount =
        announcements.filter(
            announcement =>
                announcement.notifyEligibleOnly === true
        ).length;

    setText(
        "eligibleAnnouncements",
        eligibleCount
    );

    const departments = new Set();

    announcements.forEach(announcement => {

        if (
            announcement.department &&
            announcement.department.trim() !== "" &&
            announcement.department !== "All"
        ) {
            departments.add(announcement.department);
        }
    });

    setText(
        "announcementDepartments",
        departments.size
    );
}


/* ===============================
   RECENT ACTIVITY
================================ */

function renderRecentActivity(announcements) {

    const activityContainer =
        document.getElementById("announcementActivity");

    if (!activityContainer) return;

    activityContainer.innerHTML = "";

    if (announcements.length === 0) {

        activityContainer.innerHTML = `
            <p>No recent activity.</p>
        `;

        return;
    }

    const recent =
        [...announcements]
            .sort((a, b) => {

                const dateA =
                    new Date(a.date || 0);

                const dateB =
                    new Date(b.date || 0);

                return dateB - dateA;
            })
            .slice(0, 5);

    recent.forEach(announcement => {

        const activityItem =
            document.createElement("div");

        activityItem.className =
            "activity-item";

        activityItem.innerHTML = `
            <div>

                <h4>
                    ${announcement.title || "Announcement"}
                </h4>

                <p>
                    ${
                        announcement.description ||
                        "New announcement published."
                    }
                </p>

            </div>

            <span>
                ${announcement.date || ""}
            </span>
        `;

        activityContainer.appendChild(activityItem);
    });
}


/* ===============================
   VIEW ANNOUNCEMENT
================================ */

function viewAnnouncement(announcement) {

    alert(
        "Title: " +
        (announcement.title || "-") +

        "\n\nDescription: " +
        (announcement.description || "-") +

        "\n\nDepartment: " +
        (announcement.department || "All Departments") +

        "\nYear: " +
        (
            announcement.year == 0 ||
            announcement.year == "All"
                ? "All Years"
                : announcement.year
        ) +

        "\nMinimum CGPA: " +
        (announcement.minCgpa ?? "None") +

        "\nDate: " +
        (announcement.date || "-")
    );
}


/* ===============================
   MODAL
================================ */

function setupAnnouncementModal() {

    const modal =
        document.getElementById("announcementModal");

    const newBtn =
        document.getElementById("newAnnouncementBtn");

    const cancelBtn =
        document.getElementById("cancelAnnouncement");

    const publishBtn =
        document.getElementById("publishAnnouncement");


    /* NEW ANNOUNCEMENT */

    if (newBtn) {

        newBtn.addEventListener("click", () => {

            if (modal) {
                modal.classList.add("show");
            }

        });
    }


    /* CANCEL */

    if (cancelBtn) {

        cancelBtn.addEventListener("click", () => {

            if (modal) {
                modal.classList.remove("show");
            }

        });
    }


    /* PUBLISH */

    if (publishBtn) {

        publishBtn.addEventListener(
            "click",
            createAnnouncement
        );
    }


    /* CLICK OUTSIDE MODAL */

    window.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("show");
        }

    });
}


/* ===============================
   CREATE ANNOUNCEMENT
================================ */

async function createAnnouncement() {

    const title =
        document
            .getElementById("announcementTitle")
            .value
            .trim();

    const description =
        document
            .getElementById("announcementDescription")
            .value
            .trim();

    const department =
        document
            .getElementById("announcementDepartment")
            .value;

    const yearValue =
        document
            .getElementById("announcementYear")
            .value;

    const cgpaValue =
        document
            .getElementById("announcementCgpa")
            .value;

    const notifyEligibleOnly =
        document
            .getElementById("notifyEligibleOnly")
            .checked;


    /* VALIDATION */

    if (!title || !description) {

        alert(
            "Please enter title and description."
        );

        return;
    }


    /* CONVERT YEAR */

    let year = 0;

    if (
        yearValue &&
        yearValue !== "All"
    ) {
        year = parseInt(yearValue);
    }


    /* CONVERT CGPA */

    let minCgpa = 0;

    if (cgpaValue) {
        minCgpa = parseFloat(cgpaValue);
    }


    /* ANNOUNCEMENT OBJECT */

    const announcement = {

        title: title,

        description: description,

        date:
            new Date()
                .toISOString()
                .split("T")[0],

        department: department,

        year: year,

        minCgpa: minCgpa,

        notifyEligibleOnly:
            notifyEligibleOnly
    };


    console.log(
        "Sending announcement:",
        announcement
    );


    try {

        const response =
            await fetch(
                "http://localhost:8080/announcements/create",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(
                            announcement
                        )
                }
            );


        if (!response.ok) {

            const errorText =
                await response.text();

            console.error(
                "Backend Error:",
                errorText
            );

            throw new Error(
                "Failed to create announcement"
            );
        }


        const result =
            await response.json();

        console.log(
            "Announcement created:",
            result
        );


        alert(
            "Announcement published successfully."
        );


        /* CLOSE MODAL */

        const modal =
            document.getElementById(
                "announcementModal"
            );

        if (modal) {
            modal.classList.remove("show");
        }


        /* CLEAR FORM */

        clearAnnouncementForm();


        /* RELOAD DATA */

        loadAnnouncements();


    } catch (error) {

        console.error(
            "Create Announcement Error:",
            error
        );

        alert(
            "Failed to publish announcement."
        );
    }
}


/* ===============================
   CLEAR FORM
================================ */

function clearAnnouncementForm() {

    document
        .getElementById("announcementTitle")
        .value = "";

    document
        .getElementById("announcementDescription")
        .value = "";

    document
        .getElementById("announcementCgpa")
        .value = "";

    document
        .getElementById("announcementDepartment")
        .value = "All";

    document
        .getElementById("announcementYear")
        .value = "All";

    document
        .getElementById("notifyEligibleOnly")
        .checked = true;
}


/* ===============================
   HELPER
================================ */

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value ?? 0;
    }
}