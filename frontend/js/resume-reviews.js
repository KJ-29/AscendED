/* ==========================================
        RESUME REVIEWS
========================================== */

let allReviews = [];
let filteredReviews = [];

let currentPage = 1;
const reviewsPerPage = 5;


/* ==========================================
        PAGE LOAD
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadResumeReviews();

    animateCards();

    // Search
    const searchInput =
        document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener(
            "input",
            applyFilters
        );
    }


    // Status filter
    const statusFilter =
        document.getElementById("statusFilter");

    if (statusFilter) {
        statusFilter.addEventListener(
            "change",
            applyFilters
        );
    }


    // Branch filter
    const branchFilter =
        document.getElementById("branchFilter");

    if (branchFilter) {
        branchFilter.addEventListener(
            "change",
            applyFilters
        );
    }


    // Sort
    const sortFilter =
        document.getElementById("sortFilter");

    if (sortFilter) {
        sortFilter.addEventListener(
            "change",
            applyFilters
        );
    }

});


/* ==========================================
        LOAD REVIEWS
========================================== */

async function loadResumeReviews() {

    const mentorId =
        localStorage.getItem("mentorId");

    if (!mentorId) {

        console.log("Mentor ID not found.");

        return;
    }


    try {

        const response = await fetch(
            `http://localhost:8080/resume-review/details/${mentorId}`
        );


        if (!response.ok) {

            throw new Error(
                "Unable to load resume reviews."
            );

        }


        const reviews =
            await response.json();


        allReviews = reviews;

        filteredReviews = [...reviews];


        /* ==========================================
                SUMMARY
        ========================================== */

        updateSummary(reviews);


        /* ==========================================
                BRANCH FILTER OPTIONS
        ========================================== */

        populateBranchFilter(reviews);


        /* ==========================================
                DISPLAY
        ========================================== */

        displayReviews(filteredReviews);

    }


    catch (error) {

        console.error(
            "Error loading resume reviews:",
            error
        );

    }

}


/* ==========================================
        UPDATE SUMMARY
========================================== */

function updateSummary(reviews) {

    const totalReviews =
        reviews.length;


    const pendingReviews =
        reviews.filter(
            review =>
                review.status &&
                review.status.toLowerCase() ===
                "pending"
        ).length;


    const reviewedReviews =
        reviews.filter(
            review =>
                review.status &&
                review.status.toLowerCase() ===
                "reviewed"
        ).length;


    const totalElement =
        document.getElementById(
            "totalReviews"
        );

    const pendingElement =
        document.getElementById(
            "pendingReviews"
        );

    const reviewedElement =
        document.getElementById(
            "reviewedReviews"
        );

    const atsElement =
        document.getElementById(
            "averageATS"
        );


    if (totalElement) {

        totalElement.textContent =
            totalReviews;

    }


    if (pendingElement) {

        pendingElement.textContent =
            pendingReviews;

    }


    if (reviewedElement) {

        reviewedElement.textContent =
            reviewedReviews;

    }


    // ATS is not implemented yet
    if (atsElement) {

        atsElement.textContent =
            "N/A";

    }

}


/* ==========================================
        BRANCH FILTER
========================================== */

function populateBranchFilter(reviews) {

    const branchFilter =
        document.getElementById(
            "branchFilter"
        );


    if (!branchFilter) return;


    const currentValue =
        branchFilter.value;


    const departments =
        [
            ...new Set(
                reviews
                    .map(review => review.department)
                    .filter(Boolean)
            )
        ]
        .sort();


    branchFilter.innerHTML =
        `<option value="">All Branches</option>`;


    departments.forEach(department => {

        branchFilter.innerHTML += `
            <option value="${department}">
                ${department}
            </option>
        `;

    });


    branchFilter.value =
        currentValue;

}


/* ==========================================
        APPLY FILTERS
========================================== */

function applyFilters() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const statusFilter =
        document.getElementById(
            "statusFilter"
        );


    const branchFilter =
        document.getElementById(
            "branchFilter"
        );


    const sortFilter =
        document.getElementById(
            "sortFilter"
        );


    const search =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


    const status =
        statusFilter
            ? statusFilter.value
            : "";


    const branch =
        branchFilter
            ? branchFilter.value
            : "";


    filteredReviews =
        allReviews.filter(review => {


            /* SEARCH */

            const matchesSearch =
                !search ||

                (review.studentName &&
                    review.studentName
                        .toLowerCase()
                        .includes(search))

                ||

                (review.studentId &&
                    review.studentId
                        .toLowerCase()
                        .includes(search));


            /* STATUS */

            const matchesStatus =
                !status ||

                (review.status &&
                    review.status.toLowerCase() ===
                    status.toLowerCase());


            /* BRANCH */

            const matchesBranch =
                !branch ||

                review.department === branch;


            return (
                matchesSearch &&
                matchesStatus &&
                matchesBranch
            );

        });


    /* ==========================================
            SORT
    ========================================== */

    if (sortFilter) {

        const sort =
            sortFilter.value;


        if (sort === "name") {

            filteredReviews.sort(
                (a, b) =>
                    (a.studentName || "")
                        .localeCompare(
                            b.studentName || ""
                        )
            );

        }


        else if (sort === "newest") {

            filteredReviews.sort(
                (a, b) =>
                    (b.id || 0) -
                    (a.id || 0)
            );

        }


        else if (sort === "oldest") {

            filteredReviews.sort(
                (a, b) =>
                    (a.id || 0) -
                    (b.id || 0)
            );

        }

    }

    currentPage = 1;

    displayReviews(filteredReviews);

}


/* ==========================================
        DISPLAY REVIEWS
========================================== */

function displayReviews(reviews) {

    const container = document.getElementById("reviewsContainer");
    if (!container) return;

    container.innerHTML = "";

    if (reviews.length === 0) {

        container.innerHTML = `
            <div class="no-reviews">
                <p>No resume reviews found.</p>
            </div>
        `;

        renderPagination(0);
        return;
    }

    const start = (currentPage - 1) * reviewsPerPage;
    const end = start + reviewsPerPage;

    const pageReviews = reviews.slice(start, end);

    pageReviews.forEach(review => {

        const status = review.status || "Pending";
        const isReviewed =
            status.toLowerCase() === "reviewed";

        container.innerHTML += `
            <div class="review-card">

                <div class="review-header">
                    <div>
                        <h3>${review.studentName}</h3>

                        <p>
                            ${review.studentId}
                            •
                            ${review.department}
                            •
                            Year ${review.year}
                        </p>
                    </div>

                    <span class="status">
                        ${status}
                    </span>
                </div>

                <p>
                    <strong>CGPA:</strong>
                    ${review.cgpa ?? "N/A"}
                </p>

                <p>
                    <strong>Resume:</strong>
                    ${
                        review.resume
                        ? `<a href="${review.resume}" target="_blank">
                            View Resume
                           </a>`
                        : "Not Uploaded"
                    }
                </p>

                <textarea
                    id="feedback-${review.id}"
                    placeholder="Enter feedback..."
                >${review.feedback || ""}</textarea>

                <button
                    class="submit-review-btn"
                    onclick="
                        submitFeedback(
                            ${review.id},
                            '${review.studentId}',
                            '${review.mentorId}',
                            this
                        )
                    "
                >
                    ${
                        isReviewed
                        ? "Update Feedback"
                        : "Submit Feedback"
                    }
                </button>

            </div>
        `;
    });

    renderPagination(reviews.length);
}


/* ==========================================
        SUBMIT FEEDBACK
========================================== */

async function submitFeedback(
    id,
    studentId,
    mentorId,
    button
) {

    const textarea =
        document.getElementById(
            `feedback-${id}`
        );


    if (!textarea) return;


    const feedback =
        textarea.value.trim();


    if (feedback.length < 20) {

        alert(
            "Please enter at least 20 characters."
        );

        return;
    }


    button.disabled = true;

    button.innerHTML =
        "Submitting...";


    const data = {

        id: id,

        studentId: studentId,

        mentorId: mentorId,

        status: "Reviewed",

        feedback: feedback

    };


    try {

        const response =
            await fetch(
                "http://localhost:8080/resume-review/update",
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify(data)
                }
            );


        if (!response.ok) {

            throw new Error(
                "Submission failed."
            );

        }


        alert(
            "Feedback Submitted Successfully."
        );


        await loadResumeReviews();

    }


    catch (error) {

        console.error(error);


        alert(
            "Submission Failed."
        );


        button.disabled = false;

        button.innerHTML =
            "Submit Feedback";

    }

}


/* ==========================================
        CARD ANIMATION
========================================== */

function animateCards() {

    const container =
        document.getElementById(
            "reviewsContainer"
        );


    if (!container) return;


    const observer =
        new MutationObserver(() => {

            const cards =
                document.querySelectorAll(
                    ".review-card"
                );


            cards.forEach(
                (card, index) => {

                    card.style.opacity =
                        "0";

                    card.style.transform =
                        "translateY(20px)";


                    setTimeout(() => {

                        card.style.transition =
                            ".4s";

                        card.style.opacity =
                            "1";

                        card.style.transform =
                            "translateY(0)";

                    }, index * 120);

                }
            );

        });


    observer.observe(
        container,
        {
            childList: true
        }
    );

}
function renderPagination(totalReviews) {

    const pagination =
        document.getElementById("pagination");

    if (!pagination) return;

    const totalPages =
        Math.ceil(totalReviews / reviewsPerPage);

    pagination.innerHTML = "";

    if (totalPages <= 1) {

        pagination.innerHTML = `
            <button class="page-btn active">1</button>
        `;

        return;
    }

    if (currentPage > 1) {

        pagination.innerHTML += `
            <button
                class="page-btn"
                onclick="changePage(${currentPage - 1})">
                Previous
            </button>
        `;
    }

    for (let i = 1; i <= totalPages; i++) {

        pagination.innerHTML += `
            <button
                class="page-btn ${i === currentPage ? "active" : ""}"
                onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }

    if (currentPage < totalPages) {

        pagination.innerHTML += `
            <button
                class="page-btn"
                onclick="changePage(${currentPage + 1})">
                Next
            </button>
        `;
    }
}

function changePage(page) {

    const totalPages =
        Math.ceil(
            filteredReviews.length / reviewsPerPage
        );

    if (page < 1 || page > totalPages) return;

    currentPage = page;

    displayReviews(filteredReviews);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}