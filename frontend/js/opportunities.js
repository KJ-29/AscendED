/* ==========================================
        ASCENDED OPPORTUNITIES
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadEligibleOpportunities();
    loadSavedOpportunities();

    searchOpportunity();
    filterCards();
    loadMore();

});


/* ==========================================
        SEARCH
========================================== */

function searchOpportunity() {

    const search = document.querySelector('input[type="text"]');

    if (!search) return;

    search.addEventListener("input", () => {

        const value = search.value.toLowerCase();

        document.querySelectorAll(".opportunity-card").forEach(card => {

            const text = card.innerText.toLowerCase();

            card.style.display =
                text.includes(value) ? "block" : "none";

        });

    });
}


/* ==========================================
        FILTER
========================================== */

function filterCards() {

    const filters = document.querySelectorAll("select");

    filters.forEach(select => {

        select.addEventListener("change", () => {

            const typeFilter = filters[0]?.value || "All Opportunities";
            const companyFilter = filters[1]?.value || "All Companies";

            document.querySelectorAll(".opportunity-card")
                .forEach(card => {

                    const text = card.innerText.toLowerCase();

                    let typeMatch = true;
                    let companyMatch = true;

                    if (typeFilter !== "All Opportunities") {

                        typeMatch =
                            text.includes(typeFilter.toLowerCase());

                    }

                    if (companyFilter !== "All Companies") {

                        companyMatch =
                            text.includes(companyFilter.toLowerCase());

                    }

                    card.style.display =
                        typeMatch && companyMatch
                            ? "block"
                            : "none";

                });

        });

    });
}


/* ==========================================
        APPLY
========================================== */

function applyButtons() {

    const buttons = document.querySelectorAll(".apply-btn");

    buttons.forEach(button => {

        button.addEventListener("click", async function () {

            if (this.innerHTML.trim() === "Applied") {
                return;
            }

            const opportunityId =
                Number(this.dataset.id);

            const studentId =
                localStorage.getItem("studentId");

            if (!studentId) {

                alert("Student ID not found.");
                return;

            }

            try {

                const response = await fetch(
                    "http://localhost:8080/applications/apply",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            studentId: studentId,
                            opportunityId: opportunityId
                        })
                    }
                );

                if (response.ok) {

                    alert("Application Submitted Successfully!");

                    this.innerHTML = "Applied";
                    this.disabled = true;

                    this.style.background = "#16A34A";
                    this.style.color = "#fff";

                } else {

                    alert("Application Failed");

                }

            } catch (error) {

                console.log(error);
                alert("Server Error");

            }

        });

    });
}


/* ==========================================
        SAVE
========================================== */

function saveButtons() {

    const buttons =
        document.querySelectorAll(".save-btn");

    buttons.forEach(button => {

        button.addEventListener("click", async function () {

            if (this.innerHTML.trim() === "Saved") {
                return;
            }

            const opportunityId =
                Number(this.dataset.id);

            const studentId =
                localStorage.getItem("studentId");

            if (!studentId) {

                alert("Student ID not found.");
                return;

            }

            try {

                const response = await fetch(
                    "http://localhost:8080/saved/save",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            studentId: studentId,
                            opportunityId: opportunityId
                        })
                    }
                );

                if (response.ok) {

                    alert("Opportunity Saved Successfully!");

                    this.innerHTML = "Saved";

                } else {

                    alert("Save Failed");

                }

            } catch (error) {

                console.log("ERROR:", error);
                alert("Server Error");

            }

        });

    });
}


/* ==========================================
        LOAD ELIGIBLE OPPORTUNITIES
========================================== */

async function loadEligibleOpportunities() {

    const studentId =
        localStorage.getItem("studentId");

    console.log("Student ID:", studentId);

    if (!studentId) {
        console.log("Student ID not found.");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/opportunities/eligible/${studentId}`
        );

        const opportunities =
            await response.json();

        console.log("Opportunities:", opportunities);

        const container =
            document.querySelector(".opportunities-grid");

        if (!container) return;

        container.innerHTML = "";

        for (const opportunity of opportunities) {

            /* Check application status */

            const check =
                await fetch(
                    `http://localhost:8080/applications/check/${studentId}/${opportunity.id}`
                );

            const applied =
                await check.json();


            /* Check saved status */

            const saveCheck =
                await fetch(
                    `http://localhost:8080/saved/check/${studentId}/${opportunity.id}`
                );

            const saved =
                await saveCheck.json();


            /* Create card */

            container.innerHTML += `

                <div class="opportunity-card">

                    <div class="company">

                        <div>

                            <h2>
                                ${opportunity.companyName}
                            </h2>

                            <span>
                                ${opportunity.jobRole}
                            </span>

                        </div>

                    </div>


                    <p class="desc">
                        ${opportunity.description}
                    </p>


                    <div class="details">

                        <p>
                            <strong>Eligibility:</strong>
                            ${opportunity.department}
                            • CGPA ${opportunity.minimumCgpa}+
                        </p>

                        <p>
                            <strong>Location:</strong>
                            ${opportunity.location}
                        </p>

                        <p>
                            <strong>Deadline:</strong>
                            ${opportunity.deadline}
                        </p>

                    </div>


                    <div class="actions">

                        <button
                            class="view-btn"
                            data-id="${opportunity.id}">
                            View
                        </button>


                        <button
                            class="apply-btn"
                            data-id="${opportunity.id}"
                            ${applied ? "disabled" : ""}>

                            ${applied ? "Applied" : "Apply"}

                        </button>


                        <button
                            class="save-btn"
                            data-id="${opportunity.id}">

                            ${saved ? "Saved" : "Save"}

                        </button>

                    </div>

                </div>

            `;

        }


        /* Attach events after cards are created */

        applyButtons();
        saveButtons();
        viewButtons();


        /* Card animation */

        document
            .querySelectorAll(".opportunity-card")
            .forEach((card, index) => {

                card.style.opacity = "0";
                card.style.transform =
                    "translateY(25px)";

                setTimeout(() => {

                    card.style.transition = ".45s";
                    card.style.opacity = "1";
                    card.style.transform =
                        "translateY(0)";

                }, index * 150);

            });

    } catch (error) {

        console.log(
            "Error loading opportunities:",
            error
        );

    }
}


/* ==========================================
        LOAD SAVED OPPORTUNITIES
========================================== */

async function loadSavedOpportunities() {

    const studentId =
        localStorage.getItem("studentId");

    if (!studentId) return;

    try {

        const response = await fetch(
            `http://localhost:8080/saved/${studentId}`
        );

        const savedList =
            await response.json();

        const container =
            document.querySelector("#savedContainer");

        if (!container) return;

        container.innerHTML = "";


        if (savedList.length === 0) {

            container.innerHTML = `
                <p>No saved opportunities yet.</p>
            `;

            return;

        }


        for (const saved of savedList) {

            const opportunityResponse =
                await fetch(
                    `http://localhost:8080/saved/details/${saved.opportunityId}`
                );

            const opportunity =
                await opportunityResponse.json();


            container.innerHTML += `

                <div class="saved-item">

                    <div>

                        <h4>
                            ${opportunity.companyName}
                        </h4>

                        <p>
                            ${opportunity.jobRole}
                        </p>

                    </div>


                    <a
                        href="#"
                        class="view-btn"
                        data-id="${saved.opportunityId}">

                        View

                    </a>

                </div>

            `;

        }


        viewButtons();

    } catch (error) {

        console.log(
            "Error loading saved opportunities:",
            error
        );

    }
}


/* ==========================================
        VIEW OPPORTUNITY
========================================== */

function viewButtons() {

    const buttons =
        document.querySelectorAll(".view-btn");

    buttons.forEach(button => {

        button.addEventListener("click", (event) => {

            event.preventDefault();

            const id =
                button.dataset.id;

            if (id) {
                openOpportunity(id);
            }

        });

    });
}


/* ==========================================
        OPEN OPPORTUNITY MODAL
========================================== */

async function openOpportunity(id) {

    try {

        const response = await fetch(
            `http://localhost:8080/opportunities/${id}`
        );

        const opportunity =
            await response.json();


        document.getElementById("modalCompany").innerHTML =
            opportunity.companyName;

        document.getElementById("modalRole").innerHTML =
            opportunity.jobRole;

        document.getElementById("modalDepartment").innerHTML =
            opportunity.department;

        document.getElementById("modalCgpa").innerHTML =
            opportunity.minimumCgpa;

        document.getElementById("modalLocation").innerHTML =
            opportunity.location;

        document.getElementById("modalDeadline").innerHTML =
            opportunity.deadline;

        document.getElementById("modalType").innerHTML =
            opportunity.opportunityType;

        document.getElementById("modalStatus").innerHTML =
            opportunity.status;

        document.getElementById("modalDescription").innerHTML =
            opportunity.description;


        document.getElementById("opportunityModal")
            .style.display = "flex";

    } catch (error) {

        console.log(
            "Error opening opportunity:",
            error
        );

    }
}


/* ==========================================
        CLOSE MODAL
========================================== */

const closeModal =
    document.getElementById("closeModal");

if (closeModal) {

    closeModal.addEventListener("click", () => {

        document.getElementById("opportunityModal")
            .style.display = "none";

    });

}


/* ==========================================
        LOAD MORE
========================================== */

function loadMore() {

    const button =
        document.querySelector(".load-more button");

    if (!button) return;

    button.addEventListener("click", () => {

        button.innerHTML = "Loading...";
        button.disabled = true;

        setTimeout(() => {

            button.innerHTML =
                "No More Opportunities";

        }, 1500);

    });

}