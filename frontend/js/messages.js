/* ==========================================
            ASCENDED MESSAGES
========================================== */

const studentId = localStorage.getItem("studentId");

let mentorId = "";
let currentContact = "MENTOR";


document.addEventListener("DOMContentLoaded", async () => {

    await loadMentor();

    contactSwitch();

    await loadMessages();

    sendMessage();

});


/* ==========================================
            LOAD MENTOR
========================================== */

async function loadMentor() {

    if (!studentId) {
        console.log("Student ID not found");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8080/students/mentor-id/${studentId}`
        );

        mentorId = (await response.text()).trim();

        console.log("Mentor ID =", mentorId);

    } catch (error) {

        console.log("Error loading mentor:", error);

    }
}


/* ==========================================
            CONTACT SWITCH
========================================== */

function contactSwitch() {

    const contacts = document.querySelectorAll(".contact");

    contacts.forEach(contact => {

        contact.addEventListener("click", async () => {

            contacts.forEach(c => {
                c.classList.remove("active");
            });

            contact.classList.add("active");

            const contactName =
                contact.querySelector("h3")?.innerText || "";

            const contactType =
                contact.querySelector("span")?.innerText || "";


            /* ---------- MENTOR ---------- */

            if (contactType === "Mentor") {

                currentContact = "MENTOR";

                updateChatHeader(
                    contactName,
                    "Mentor"
                );

                await loadMessages();
            }


            /* ---------- CDC ---------- */

            else if (contactType === "Official Updates") {

                currentContact = "CDC";

                updateChatHeader(
                    contactName,
                    "Official Updates"
                );

                            await loadMessages();

            }

        });

    });

}

/* ==========================================
            UPDATE CHAT HEADER
========================================== */

function updateChatHeader(name, type) {

    const headerName =
        document.querySelector(".chat-header h2");

    const headerType =
        document.querySelector(".chat-header span");

    if (headerName) {
        headerName.innerText = name;
    }

    if (headerType) {
        headerType.innerText = type;
    }

}


/* ==========================================
            LOAD MESSAGES
========================================== */

async function loadMessages() {

    if (!studentId) {
        console.log("Student ID not found");
        return;
    }

    try {

        let url = "";


        /* ---------- MENTOR CHAT ---------- */

        if (currentContact === "MENTOR") {

            if (!mentorId) {
                console.log("Mentor ID not found");
                return;
            }

            url =
                `http://localhost:8080/messages/conversation` +
                `?studentId=${studentId}` +
                `&mentorId=${mentorId}`;

        }


        /* ---------- CDC CHAT ---------- */

        else if (currentContact === "CDC") {

            url =
                `http://localhost:8080/messages/cdc/${studentId}`;

        }


        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to load messages");
        }

        const messages = await response.json();

        const container =
            document.getElementById("messagesContainer");

        if (!container) {
            return;
        }

        container.innerHTML = "";


        /* ---------- NO MESSAGES ---------- */

        if (messages.length === 0) {

            container.innerHTML = `
                <div class="no-messages">
                    <p>No messages yet.</p>
                </div>
            `;

            return;
        }


        /* ---------- DISPLAY MESSAGES ---------- */

        messages.forEach(msg => {

            const messageClass =
                msg.sender === "STUDENT"
                    ? "sent"
                    : "received";

            const time =
                msg.sentAt
                    ? new Date(msg.sentAt)
                        .toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit"
                        })
                    : "";

            container.innerHTML += `
                <div class="message ${messageClass}">
                    <p>${msg.message}</p>
                    <span>${time}</span>
                </div>
            `;

        });

        autoScroll();

    } catch (error) {

        console.log(
            "Error loading messages:",
            error
        );

    }

}


/* ==========================================
            SEND MESSAGE
========================================== */

function sendMessage() {

    const input =
        document.getElementById("messageInput");

    const send =
        document.querySelector(".send-btn");

    if (!input || !send) {
        return;
    }


    send.addEventListener("click", async () => {

        const text = input.value.trim();

        if (text === "") {
            return;
        }


        const messageData = {

            studentId: studentId,

            mentorId:
                currentContact === "MENTOR"
                    ? mentorId
                    : null,

            receiverType:
                currentContact === "MENTOR"
                    ? "MENTOR"
                    : "CDC",

            sender: "STUDENT",

            message: text

        };


        console.log(
            "Sending message:",
            messageData
        );


        try {

            const response = await fetch(
                "http://localhost:8080/messages/send",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(messageData)
                }
            );


            if (response.ok) {

                input.value = "";

                await loadMessages();

            } else {

                alert("Message Failed");

            }

        } catch (error) {

            console.log(
                "Error sending message:",
                error
            );

            alert("Message Failed");

        }

    });


    /* ---------- ENTER KEY ---------- */

    input.addEventListener("keypress", (event) => {

        if (event.key === "Enter") {

            event.preventDefault();

            send.click();

        }

    });

}


/* ==========================================
            AUTO SCROLL
========================================== */

function autoScroll() {

    const messages =
        document.querySelector(".messages");

    if (!messages) {
        return;
    }

    messages.scrollTop =
        messages.scrollHeight;

}


/* ==========================================
            QUICK ACTIONS
========================================== */

const actions =
    document.querySelectorAll(
        ".action-buttons button"
    );

actions.forEach(button => {

    button.addEventListener("click", () => {

        alert(button.innerText);

    });

});