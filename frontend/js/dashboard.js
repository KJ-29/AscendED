/* ==========================================
            ASCENDED DASHBOARD
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadStudentData();

    animateCareerScore();

    updateReadinessLevel();

    animateCards();

    initializeButtons();

    loadCounts();

    loadNotifications();

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationPanel =
        document.getElementById("notificationPanel");

    if (notificationBtn && notificationPanel) {

        notificationBtn.addEventListener("click", () => {
            notificationPanel.classList.toggle("show");
        });

    }

});

/* ==========================================
        CAREER SCORE ANIMATION
========================================== */

function animateCareerScore() {

    const score = document.getElementById("careerScore");

    if (!score) return;

    const finalScore = parseInt(score.textContent) || 82;

    let current = 0;

    score.textContent = "0%";

    const timer = setInterval(() => {

        current++;

        score.textContent = current + "%";

        if (current >= finalScore) {

            clearInterval(timer);

        }

    }, 20);

}


/* ==========================================
        READINESS LEVEL
========================================== */

function updateReadinessLevel() {

    const score = document.querySelector(".readiness-score");

    const level = document.querySelector(".readiness-level");

    if (!score || !level) return;

    const value = parseInt(score.textContent) || 82;

    setTimeout(() => {

        if (value >= 90) {

            level.textContent = "Excellent";
            level.style.color = "#16A34A";

        }

        else if (value >= 75) {

            level.textContent = "Placement Ready";
            level.style.color = "#2563EB";

        }

        else if (value >= 60) {

            level.textContent = "Good Progress";
            level.style.color = "#F59E0B";

        }

        else {

            level.textContent = "Needs Improvement";
            level.style.color = "#DC2626";

        }

    }, 1700);

}


/* ==========================================
        CARD ANIMATION
========================================== */

function animateCards() {

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform = "translateY(20px)";

        setTimeout(() => {

            card.style.transition = ".4s ease";

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }, index * 120);

    });

}


/* ==========================================
        BUTTON LOADING
========================================== */

function initializeButtons() {

    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            const original = this.innerHTML;

            this.disabled = true;

            this.innerHTML = "Please Wait...";

            setTimeout(() => {

                this.disabled = false;

                this.innerHTML = original;

            }, 1200);

        });

    });

}


/* ==========================================
        CAREER BREAKDOWN
========================================== */

const breakdownButton = document.querySelector(".view-breakdown-btn");

if (breakdownButton) {

    breakdownButton.addEventListener("click", () => {

        alert(

            `Career Readiness Breakdown

Resume              20/20
Profile             09/10
Projects            15/15
Skills              12/15
CGPA                08/10
Certificates        06/10
Mentor Feedback     08/10
Activity            04/05
Career Planning     05/05
Opportunity Match   09/10`

        );

    });

}


/* ==========================================
        NOTIFICATION BUTTON
========================================== */

const notify = document.querySelector(".notify");

if (notify) {

    notify.addEventListener("click", () => {

        alert(

            `Notifications

• Mentor reviewed your resume.

• New internship opportunity available.

• Session tomorrow at 4 PM.`

        );

    });



}

/* ==========================================
        LOAD STUDENT DATA
========================================== */

async function loadStudentData() {

    // Show name immediately from localStorage
    const studentName = localStorage.getItem("studentName");

    if (studentName) {
        document.querySelector(".welcome-name").innerHTML =
            "Welcome Back, " + studentName ;
    }

    // Get Student ID
    const studentId = localStorage.getItem("studentId");

    if (!studentId) return;

    try {

        const response = await fetch(
            "http://localhost:8080/student/" + studentId
        );

        if (!response.ok) {
            throw new Error("Student not found");
        }

        const student = await response.json();

        // Update welcome name with latest DB value
        document.querySelector(".welcome-name").innerHTML =
            "Welcome Back, " + student.fullName;

        // Career Score
        document.getElementById("careerScore").innerText =
            student.careerReadiness + "%";

        // Save latest values
        localStorage.setItem("studentName", student.fullName);
        localStorage.setItem("careerReadiness", student.careerReadiness);

        // Only if these IDs exist in HTML
        if (document.getElementById("studentDepartment")) {
            document.getElementById("studentDepartment").innerText =
                student.department;
        }

        if (document.getElementById("studentCgpa")) {
            document.getElementById("studentCgpa").innerText =
                student.cgpa;
        }

        if (document.getElementById("studentYear")) {
            document.getElementById("studentYear").innerText =
                student.year;
        }

    }

    catch (error) {

        console.log(error);

    }

}

async function loadCounts(){

    const studentId = localStorage.getItem("studentId");

    if(!studentId) return;


    try{

        const applicationResponse = await fetch(
            `http://localhost:8080/applications/count/${studentId}`
        );


        const savedResponse = await fetch(
            `http://localhost:8080/saved/count/${studentId}`
        );


        const applications = await applicationResponse.json();

        const saved = await savedResponse.json();



        const applicationCount =
        document.getElementById("applicationCount");


        const savedCount =
        document.getElementById("savedCount");



        if(applicationCount){
            applicationCount.innerText = applications;
        }


        if(savedCount){
            savedCount.innerText = saved;
        }


    }

    catch(error){

        console.log(error);

    }

}

async function loadNotifications() {

    const studentId = localStorage.getItem("studentId");

    if (!studentId) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/notifications/${studentId}`
        );

        if (!response.ok) {
            throw new Error("Failed to load notifications");
        }

        const notifications = await response.json();

        const container =
            document.getElementById("notificationList");

        if (!container) {
            return;
        }

        container.innerHTML = "";

        if (notifications.length === 0) {

            container.innerHTML =
                `<p class="no-notification">No notifications.</p>`;

            return;
        }

        notifications.forEach(notification => {

            container.innerHTML += `
                <div class="notification-item">

                    <h4>${notification.title}</h4>

                    <p>${notification.message}</p>

                    <span>${notification.date}</span>

                </div>
            `;

        });

    } catch (error) {

        console.log("Notification Error:", error);

    }
}