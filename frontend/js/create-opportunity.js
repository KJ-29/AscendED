/* ==========================================
        CREATE OPPORTUNITY
========================================== */

console.log("create-opportunity.js loaded");

document.addEventListener("DOMContentLoaded", () => {



    previewEligibility();

    publishOpportunity();

    clearForm();

});




function previewEligibility() {

    const preview = document.querySelector(".preview-btn");

    if (!preview) return;

    preview.addEventListener("click", () => {

        const cgpa = document.querySelector("#minimumCgpa")?.value || "8.0";

        const branch = document.querySelector("#department")?.value || "CSE";

        const year = document.querySelector("#year")?.value || "2nd Year";

        alert(

            `Eligible Students Preview

CGPA : ${cgpa}

Branch : ${branch}

Year : ${year}

Matching Students : 47`

        );

    });

}


function publishOpportunity() {

    const form = document.getElementById("opportunityForm");

    if (!form) return;

    form.addEventListener("submit", async function (e) {

        console.log("Submit Clicked");

        e.preventDefault();

        const inputs = form.querySelectorAll("input[required], select[required], textarea[required]");

        for (const input of inputs) {

            if (input.value.trim() === "") {

                alert("Please fill all required fields.");

                input.focus();

                return;

            }

        }

        const opportunity = {

            companyName: document.getElementById("companyName").value,

            jobRole: document.getElementById("jobRole").value,

            opportunityType: document.getElementById("opportunityType").value,

            department: document.getElementById("department").value,

            year: parseInt(document.getElementById("year").value),

            minimumCgpa: parseFloat(document.getElementById("minimumCgpa").value),

            location: document.getElementById("location").value,

            deadline: document.getElementById("deadline").value,

            description: document.getElementById("description").value

        };

        try {

            const response = await fetch("http://localhost:8080/opportunities/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(opportunity)
            });

            console.log("Status:", response.status);

            const result = await response.text();

            console.log("Response:", result);

            if (response.ok) {

                alert("Opportunity Published Successfully!");

                form.reset();

                window.location.href = "cdc-opportunities.html";

            }
            else {

                alert(result);

            }



            // if(response.ok){

            //     alert("Opportunity Published Successfully!");

            //     form.reset();

            //     window.location.href="cdc-opportunities.html";

            // }

            // else{

            //     alert("Failed to publish opportunity.");

            // }

        }

        catch (error) {

            console.error("Error:", error);

            alert(error);

        }

    });

}

const draft = document.querySelector(".draft-btn");

if (draft) {

    draft.addEventListener("click", () => {

        alert("Draft Saved.");

    });

}


const description = document.querySelector("textarea");

if (description) {

    description.addEventListener("input", () => {

        console.log(

            "Characters :",

            description.value.length

        );

    });

}


if (description) {

    description.addEventListener("input", () => {

        localStorage.setItem(

            "cdcOpportunityDraft",

            description.value

        );

    });

    const data = localStorage.getItem(

        "cdcOpportunityDraft"

    );

    if (data) {

        description.value = data;

    }

}

const deadline = document.querySelector('input[type="date"]');

if (deadline) {

    deadline.addEventListener("change", () => {

        const today = new Date();

        const selected = new Date(deadline.value);

        if (selected < today) {

            alert(

                "Deadline cannot be in the past."

            );

            deadline.value = "";

        }

    });

}


const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(25px)";

    setTimeout(() => {

        card.style.transition = ".4s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 120);

});


cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-4px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

function clearForm() {

    const clear = document.querySelector(".clear-btn");

    if (!clear) return;

    clear.addEventListener("click", () => {

        const fields = document.querySelectorAll(

            "input,textarea,select"

        );

        fields.forEach(field => {

            if (field.type !== "button") {

                field.value = "";

            }

        });

    });

}