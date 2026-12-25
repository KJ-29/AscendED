document.addEventListener("DOMContentLoaded", () => {

    loadStudentResumeReview();

    const button =
        document.getElementById("requestResumeReviewBtn");

    if (button) {
        button.addEventListener(
            "click",
            requestResumeReview
        );
    }

});


async function loadStudentResumeReview() {

    const studentId =
        localStorage.getItem("studentId");

    if (!studentId) {
        console.log("Student ID not found.");
        return;
    }

    const status =
        document.getElementById("resumeReviewStatus");

    const feedback =
        document.getElementById("resumeReviewFeedback");

    const button =
        document.getElementById("requestResumeReviewBtn");

    try {

        const response = await fetch(
            `http://localhost:8080/resume-review/student/${studentId}`
        );

        /*
         * No review exists yet
         */
        if (!response.ok) {

            status.textContent =
                "You have not requested a resume review yet.";

            button.textContent =
                "Request Resume Review";

            button.disabled = false;

            feedback.innerHTML = "";

            return;
        }


        const review = await response.json();


        /*
         * No review record
         */
        if (!review) {

            status.textContent =
                "You have not requested a resume review yet.";

            button.textContent =
                "Request Resume Review";

            button.disabled = false;

            return;
        }


        /*
         * PENDING
         */
        if (review.status === "Pending") {

            status.textContent =
                "Your resume is currently waiting for mentor review.";

            button.textContent =
                "Review Requested";

            button.disabled = true;

            return;
        }


        /*
         * REVIEWED
         */
        if (review.status === "Reviewed") {

            status.textContent =
                "Your mentor has reviewed your resume.";

            button.textContent =
                "Request Review Again";

            button.disabled = false;


            if (review.feedback) {

                feedback.innerHTML = `
                    <div class="feedback-box">

                        <strong>Mentor Feedback</strong>

                        <p>${review.feedback}</p>

                    </div>
                `;

            }

        }

    }

    catch (error) {

        console.error(
            "Error loading resume review:",
            error
        );

    }

}


async function requestResumeReview() {

    const studentId =
        localStorage.getItem("studentId");

    if (!studentId) {

        alert("Student ID not found.");

        return;
    }


    const button =
        document.getElementById(
            "requestResumeReviewBtn"
        );

    button.disabled = true;

    button.textContent =
        "Requesting...";


    try {

        /*
         * First check whether a review already exists
         */

        const checkResponse = await fetch(
            `http://localhost:8080/resume-review/student/${studentId}`
        );


        /*
         * FIRST TIME REQUEST
         * No existing review
         */

        if (!checkResponse.ok) {

            const data = {

                studentId: studentId,

                mentorId: "MTR001",

                status: "Pending"

            };


            const response = await fetch(
                "http://localhost:8080/resume-review/create",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(data)
                }
            );


            if (!response.ok) {

                throw new Error(
                    "Unable to create review request."
                );

            }

        }


        /*
         * REVIEW ALREADY EXISTS
         * Request review again
         */

        else {

            const response = await fetch(
                `http://localhost:8080/resume-review/request-again/${studentId}`,
                {
                    method: "PUT"
                }
            );


            if (!response.ok) {

                throw new Error(
                    "Unable to request review again."
                );

            }

        }


        alert(
            "Resume review request submitted successfully."
        );


        loadStudentResumeReview();

    }


    catch (error) {

        console.error(error);

        alert(
            "Failed to submit resume review request."
        );


        button.disabled = false;

        button.textContent =
            "Request Resume Review";

    }

}