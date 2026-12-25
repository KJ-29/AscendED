/* ==========================================
        ASCENDED SCHEDULE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    sessionButtons();

    animateSessions();

    reminderButtons();

    filterSessions();

});

/* ==========================================
        VIEW SESSION
========================================== */

function sessionButtons() {

    const buttons = document.querySelectorAll(".view-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            alert(

                `Session Details

Student : Khushi Jain

Mode : Google Meet

Duration : 45 Minutes

Topic :
Resume Review
Career Guidance
Placement Preparation`

            );

        });

    });

}

/* ==========================================
        COMPLETE SESSION
========================================== */

const complete = document.querySelectorAll(".complete-btn");

complete.forEach(button => {

    button.addEventListener("click", function () {

        if (this.innerHTML === "Completed") return;

        this.disabled = true;

        this.innerHTML = "Updating...";

        setTimeout(() => {

            this.innerHTML = "Completed";

            this.style.background = "#16A34A";

            this.style.color = "#fff";

        }, 1200);

    });

});


/* ==========================================
        REMINDER
========================================== */

function reminderButtons() {

    const reminder = document.querySelectorAll(".reminder-btn");

    reminder.forEach(button => {

        button.addEventListener("click", () => {

            alert("Reminder sent successfully.");

        });

    });

}


/* ==========================================
        SEARCH
========================================== */

const search = document.querySelector(".search input");

if (search) {

    const cards = document.querySelectorAll(".session-card");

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


/* ==========================================
        FILTER
========================================== */

function filterSessions() {

    const filters = document.querySelectorAll("select");

    const cards = document.querySelectorAll(".session-card");

    filters.forEach(filter => {

        filter.addEventListener("change", () => {

            cards.forEach(card => {

                card.style.opacity = "0";

                setTimeout(() => {

                    card.style.opacity = "1";

                }, 200);

            });

        });

    });

}


/* ==========================================
        ANIMATION
========================================== */

function animateSessions() {

    const cards = document.querySelectorAll(".session-card");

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


/* ==========================================
        TODAY
========================================== */

const today = document.querySelector(".today-btn");

if (today) {

    today.addEventListener("click", () => {

        alert("Showing today's sessions.");

    });

}


/* ==========================================
        UPCOMING
========================================== */

const upcoming = document.querySelector(".upcoming-btn");

if (upcoming) {

    upcoming.addEventListener("click", () => {

        alert("Showing upcoming sessions.");

    });

}


/* ==========================================
        NOTIFICATIONS
========================================== */

const notify = document.querySelector(".notify");

if (notify) {

    notify.addEventListener("click", () => {

        alert(

            `Notifications

• Session starts in 30 minutes.

• Two students requested meetings.

• One session was rescheduled.`

        );

    });

}