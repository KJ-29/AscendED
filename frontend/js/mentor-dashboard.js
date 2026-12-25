document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // MENTOR PROFILE
    // ===============================

    document.getElementById("mentorName").textContent =
        "Dr. Priya Sharma";

    document.getElementById("mentorCardName").textContent =
        "Dr. Priya Sharma";

    document.getElementById("mentorDesignation").textContent =
        "Associate Professor";

    document.getElementById("mentorDepartment").textContent =
        "Computer Science";

    document.getElementById("mentorId").textContent =
        "MTR001";


    // ===============================
    // DASHBOARD STATS
    // ===============================

    document.getElementById("studentCount").textContent =
        "4";

    document.getElementById("resumeCount").textContent =
        "3";

    document.getElementById("meetingCount").textContent =
        "2";

    document.getElementById("averageReadiness").textContent =
        "82%";


    // ===============================
    // ASSIGNED STUDENTS
    // ===============================

    const studentList =
        document.getElementById("studentList");

    if (studentList) {

        studentList.innerHTML = `

            <div class="student-item">

                <div>
                    <strong>Ananya Mehta</strong>
                    <span>STU02CSE003</span>
                </div>

                <div>
                    <span>Computer Science</span>
                    <strong>82%</strong>
                </div>

            </div>


            <div class="student-item">

                <div>
                    <strong>Riya Sharma</strong>
                    <span>STU02CSE004</span>
                </div>

                <div>
                    <span>Computer Science</span>
                    <strong>76%</strong>
                </div>

            </div>


            <div class="student-item">

                <div>
                    <strong>Rahul Mehta</strong>
                    <span>STU02CSE007</span>
                </div>

                <div>
                    <span>Computer Science</span>
                    <strong>88%</strong>
                </div>

            </div>


            <div class="student-item">

                <div>
                    <strong>Priyanshi Jain</strong>
                    <span>STU02CSE008</span>
                </div>

                <div>
                    <span>Computer Science</span>
                    <strong>81%</strong>
                </div>

            </div>

        `;
    }


    // ===============================
    // RESUME REVIEW QUEUE
    // ===============================

    const reviewQueue =
        document.getElementById("resumeReviewQueue");

    if (reviewQueue) {

        reviewQueue.innerHTML = `

            <div class="review-item">

                <div>
                    <strong>Rahul Mehta</strong>
                    <span>Submitted 2 days ago</span>
                </div>

                <span class="status pending">
                    Pending
                </span>

            </div>


            <div class="review-item">

                <div>
                    <strong>Priyanshi Jain</strong>
                    <span>Submitted Today</span>
                </div>

                <span class="status pending">
                    Pending
                </span>

            </div>


            <div class="review-item">

                <div>
                    <strong>Ananya Mehta</strong>
                    <span>Awaiting Feedback</span>
                </div>

                <span class="status review">
                    In Review
                </span>

            </div>

        `;
    }

});