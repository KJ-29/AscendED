/* ==========================================
        CDC OPPORTUNITIES
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadOpportunities();

    searchOpportunity();

    filterOpportunity();

    editOpportunity();

    closeOpportunity();

    duplicateOpportunity();

    animateCards();

});


function searchOpportunity() {

    const search = document.querySelector('input[type="text"]');

    if (!search) return;

    const cards = document.querySelectorAll(".opportunity-card");

    search.addEventListener("keyup", () => {

        const value = search.value.toLowerCase();

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            card.style.display = text.includes(value)

                ? "block"

                : "none";

        });

    });

}


function filterOpportunity() {

    const filters = document.querySelectorAll("select");

    const cards = document.querySelectorAll(".opportunity-card");

    filters.forEach(filter => {

        filter.addEventListener("change", () => {

            cards.forEach(card => {

                card.style.opacity = "0";

                setTimeout(() => {

                    card.style.opacity = "1";

                }, 180);

            });

        });

    });

}


function editOpportunity() {

    const buttons = document.querySelectorAll(".edit-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            alert(

                `Edit Opportunity

Update eligibility

Update deadline

Update description`

            );

        });

    });

}

function closeOpportunity() {

    const buttons = document.querySelectorAll(".close-btn");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            const result = confirm(

                "Close this opportunity?"

            );

            if (!result) return;

            this.disabled = true;

            this.innerHTML = "Closing...";

            setTimeout(() => {

                this.innerHTML = "Closed";

                this.style.background = "#EF4444";

                this.style.color = "#fff";

            }, 1200);

        });

    });

}


const remove = document.querySelectorAll(".delete-btn");

remove.forEach(button => {

    button.addEventListener("click", () => {

        const result = confirm(

            "Delete this opportunity?"

        );

        if (result) {

            alert("Opportunity Deleted");

        }

    });

});


function duplicateOpportunity() {

    const buttons = document.querySelectorAll(".duplicate-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            alert(

                "Opportunity duplicated successfully."

            );

        });

    });

}

const applicants = document.querySelectorAll(".applicant-btn");

applicants.forEach(button => {

    button.addEventListener("click", () => {

        alert(

            `Applicants

Total : 56

Eligible : 42

Applied : 31`

        );

    });

});


function animateCards() {

    const cards = document.querySelectorAll(".opportunity-card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = ".4s";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 120);

    });

}

const cards = document.querySelectorAll(".opportunity-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-4px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

/* ===========================
      LOAD OPPORTUNITIES
=========================== */

async function loadOpportunities() {

    console.log("loadOpportunities called");

    const response = await fetch("http://localhost:8080/opportunities");

    const opportunities = await response.json();

    const table = document.getElementById("opportunityTable");

    table.innerHTML = "";

    opportunities.forEach(opportunity => {

        table.innerHTML += `

        <tr>

            <td>${opportunity.companyName}</td>

            <td>${opportunity.jobRole}</td>

            <td>${opportunity.opportunityType}</td>

            <td>

                ${opportunity.department}

                • CGPA ${opportunity.minimumCgpa}+

            </td>

            <td>0</td>

            <td>${opportunity.deadline}</td>

            <td>

                <span class="live">

                    ${opportunity.status}

                </span>

            </td>

            <td>

                <button class="table-btn">

                    Manage

                </button>

            </td>

        </tr>

        `;

    });

}