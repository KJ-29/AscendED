/* ==========================================
        APPLIED OPPORTUNITIES
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    loadAppliedOpportunities();
});


/* ==========================================
        LOAD APPLIED OPPORTUNITIES
========================================== */

async function loadAppliedOpportunities() {

    const studentId = localStorage.getItem("studentId");

    if (!studentId) {
        console.log("Student ID not found");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/applications/student/${studentId}`
        );

        const applications = await response.json();

        const container = document.getElementById("appliedContainer");

        container.innerHTML = "";

        if (applications.length === 0) {

            container.innerHTML = `
                <h3>No applications submitted yet.</h3>
            `;

            return;
        }

        for (const application of applications) {

            const opportunityResponse = await fetch(
                `http://localhost:8080/applications/details/${application.opportunityId}`
            );

            const opportunity = await opportunityResponse.json();

            container.innerHTML += `
                <div class="saved-item">

                    <div>

                        <h3>${opportunity.companyName}</h3>

                        <p>${opportunity.jobRole}</p>

                        <p>${opportunity.location}</p>

                        <p>
                            Deadline : ${opportunity.deadline}
                        </p>

                    </div>

                    <span class="status">
                        ${application.status}
                    </span>

                </div>
            `;
        }

    }
    catch (error) {

        console.log("Error loading applied opportunities:", error);

    }
}