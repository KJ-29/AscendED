document.addEventListener("DOMContentLoaded", () => {
    loadMentors();

    document.getElementById("mentorSearch")
        ?.addEventListener("input", applyFilters);

    document.getElementById("departmentFilter")
        ?.addEventListener("change", applyFilters);

    document.getElementById("sortFilter")
        ?.addEventListener("change", applyFilters);

    document.getElementById("closeMentorModal")
        ?.addEventListener("click", closeMentorModal);

    document.getElementById("cancelMentor")
        ?.addEventListener("click", closeMentorModal);

    document.getElementById("saveMentor")
        ?.addEventListener("click", saveMentor);
});

let allMentors = [];


// ================= LOAD MENTORS =================

async function loadMentors() {

    try {

        const response = await fetch(
            "http://localhost:8080/mentor/all"
        );

        if (!response.ok) {
            throw new Error("Failed to load mentors");
        }

        allMentors = await response.json();

        // Get assigned student count for every mentor
        await Promise.all(
            allMentors.map(async mentor => {

                try {

                    const studentResponse = await fetch(
                        `http://localhost:8080/mentor/${mentor.mentorId}/students`
                    );

                    if (studentResponse.ok) {

                        const students =
                            await studentResponse.json();

                        mentor.studentCount = students.length;

                    } else {

                        mentor.studentCount = 0;
                    }

                } catch (error) {

                    console.error(
                        "Student count error:",
                        mentor.mentorId,
                        error
                    );

                    mentor.studentCount = 0;
                }
            })
        );

        renderMentors(allMentors);
        updateSummary(allMentors);

    } catch (error) {

        console.error("Mentor Error:", error);

        const tbody =
            document.getElementById("mentorTableBody");

        if (tbody) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="7">
                        Unable to load mentors.
                    </td>
                </tr>
            `;
        }
    }
}

// ================= RENDER =================

function renderMentors(mentors) {

    const tbody =
        document.getElementById("mentorTableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (mentors.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="7">
                    No mentors found.
                </td>
            </tr>
        `;

        return;
    }

    mentors.forEach(mentor => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <strong>${mentor.mentorId || "-"}</strong>
            </td>

            <td>
                ${mentor.fullName || "-"}
            </td>

            <td>
                ${mentor.department || "-"}
            </td>

            <td>
                ${mentor.designation || "-"}
            </td>

            <td>
                ${mentor.email || "-"}
            </td>

            <td>
                ${mentor.studentCount || 0}
            </td>

            <td>
                <button
                    class="table-btn view-btn"
                    onclick="viewMentor('${mentor.mentorId}')">
                    View
                </button>

                <button
                    class="table-btn manage-btn"
                    onclick="manageMentor('${mentor.mentorId}')">
                    Manage
                </button>
            </td>
        `;

        tbody.appendChild(row);
    });
}

// ================= SUMMARY =================

function updateSummary(mentors) {

    setText("totalMentors", mentors.length);

    const cse = mentors.filter(
        mentor =>
            mentor.department &&
            mentor.department.toLowerCase() === "computer science"
    ).length;

    const it = mentors.filter(
        mentor =>
            mentor.department &&
            mentor.department.toLowerCase() === "information technology"
    ).length;

    const departments = new Set(
        mentors
            .map(mentor => mentor.department)
            .filter(Boolean)
    );

    setText("cseMentors", cse);
    setText("itMentors", it);
    setText("departmentCount", departments.size);
}


// ================= SEARCH + FILTER =================

function applyFilters() {

    const search =
        document.getElementById("mentorSearch")
            ?.value
            .toLowerCase()
            .trim() || "";

    const department =
        document.getElementById("departmentFilter")
            ?.value || "All";

    const sort =
        document.getElementById("sortFilter")
            ?.value || "Default";


    let filtered = allMentors.filter(mentor => {

        const text = `
            ${mentor.mentorId || ""}
            ${mentor.fullName || ""}
            ${mentor.email || ""}
            ${mentor.department || ""}
            ${mentor.designation || ""}
        `.toLowerCase();

        const matchesSearch = text.includes(search);

        const matchesDepartment =
            department === "All" ||
            mentor.department === department;

        return matchesSearch && matchesDepartment;
    });


    if (sort === "Name A-Z") {

        filtered.sort((a, b) =>
            (a.fullName || "").localeCompare(
                b.fullName || ""
            )
        );

    } else if (sort === "Name Z-A") {

        filtered.sort((a, b) =>
            (b.fullName || "").localeCompare(
                a.fullName || ""
            )
        );
    }


    renderMentors(filtered);
}


// ================= VIEW =================

function viewMentor(mentorId) {

    const mentor = allMentors.find(
        m => m.mentorId === mentorId
    );

    if (!mentor) return;

    document.getElementById("mentorModalTitle").textContent =
        "Mentor Profile";

    document.getElementById("mentorId").value =
        mentor.mentorId || "";

    document.getElementById("mentorName").value =
        mentor.fullName || "";

    document.getElementById("mentorEmail").value =
        mentor.email || "";

    document.getElementById("mentorDepartment").value =
        mentor.department || "";

    document.getElementById("mentorDesignation").value =
        mentor.designation || "";

    setMentorFieldsDisabled(true);

    document.getElementById("saveMentor").style.display = "none";

    document.getElementById("mentorModal").classList.add("show");
}


// ================= MANAGE =================

function manageMentor(mentorId) {

    const mentor = allMentors.find(
        m => m.mentorId === mentorId
    );

    if (!mentor) return;

    document.getElementById("mentorModalTitle").textContent =
        "Manage Mentor";

    document.getElementById("mentorId").value =
        mentor.mentorId || "";

    document.getElementById("mentorName").value =
        mentor.fullName || "";

    document.getElementById("mentorEmail").value =
        mentor.email || "";

    document.getElementById("mentorDepartment").value =
        mentor.department || "";

    document.getElementById("mentorDesignation").value =
        mentor.designation || "";

    setMentorFieldsDisabled(false);

    document.getElementById("mentorId").disabled = true;

    document.getElementById("saveMentor").style.display = "inline-block";

    document.getElementById("mentorModal").classList.add("show");
}


// ================= SAVE =================

async function saveMentor() {

    const mentorId =
        document.getElementById("mentorId").value;

    const updatedMentor = {

        fullName:
            document.getElementById("mentorName").value.trim(),

        email:
            document.getElementById("mentorEmail").value.trim(),

        department:
            document.getElementById("mentorDepartment").value.trim(),

        designation:
            document.getElementById("mentorDesignation").value.trim()
    };


    if (!updatedMentor.fullName) {
        alert("Please enter mentor name.");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/mentor/${mentorId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(updatedMentor)
            }
        );


        if (!response.ok) {
            throw new Error("Failed to update mentor");
        }


        alert("Mentor updated successfully.");

        closeMentorModal();

        loadMentors();


    } catch (error) {

        console.error("Update Mentor Error:", error);

        alert("Unable to update mentor.");
    }
}


// ================= MODAL =================

function closeMentorModal() {

    const modal =
        document.getElementById("mentorModal");

    if (modal) {
        modal.classList.remove("show");
    }
}


function setMentorFieldsDisabled(disabled) {

    document.getElementById("mentorName").disabled = disabled;
    document.getElementById("mentorEmail").disabled = disabled;
    document.getElementById("mentorDepartment").disabled = disabled;
    document.getElementById("mentorDesignation").disabled = disabled;
}


// ================= HELPER =================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}