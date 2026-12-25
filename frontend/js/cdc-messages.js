/* ==========================================
            ASCENDED CDC MESSAGES
========================================== */

let allMessages = [];

let selectedStudentId = "";


document.addEventListener("DOMContentLoaded", () => {

    loadCDCMessages();

    setupSendButton();

});


/* ==========================================
            LOAD CDC MESSAGES
========================================== */

async function loadCDCMessages() {

    try {

        const response = await fetch(
            "http://localhost:8080/messages/cdc/all"
        );

        if (!response.ok) {
            throw new Error("Failed to load CDC messages");
        }

        allMessages = await response.json();

        displayStudents();

    } catch (error) {

        console.log(
            "Error loading CDC messages:",
            error
        );

    }

}


/* ==========================================
            DISPLAY STUDENTS
========================================== */

function displayStudents() {

    const container =
        document.getElementById("studentList");

    if (!container) return;

    container.innerHTML = "";

    const studentIds = [
        ...new Set(
            allMessages.map(
                message => message.studentId
            )
        )
    ];

    if (studentIds.length === 0) {

        container.innerHTML = `
            <p class="empty-text">
                No student messages yet.
            </p>
        `;

        return;
    }

    studentIds.forEach(studentId => {

        const studentMessages =
            allMessages.filter(
                message =>
                    message.studentId === studentId
            );

        const lastMessage =
            studentMessages[
                studentMessages.length - 1
            ];

        const div =
            document.createElement("div");

        div.className = "student-contact";

        div.innerHTML = `
            <div>
                <h3>${studentId}</h3>
                <p>${lastMessage.message}</p>
            </div>
        `;

        div.addEventListener(
            "click",
            () => selectStudent(studentId, div)
        );

        container.appendChild(div);

    });

}


function selectStudent(studentId, element) {

    selectedStudentId = studentId;

    document
        .querySelectorAll(".student-contact")
        .forEach(contact => {
            contact.classList.remove("active");
        });

    element.classList.add("active");

    document.getElementById(
        "chatStudent"
    ).innerText = studentId;

    document.getElementById(
        "chatSubtitle"
    ).innerText = "CDC Communication";

    displayConversation();

}


/* ==========================================
            SELECT STUDENT
========================================== */

function selectStudent(studentId) {

    selectedStudentId = studentId;


    document
        .querySelectorAll(".student-contact")
        .forEach(contact => {

            contact.classList.remove("active");

        });


    event.currentTarget.classList.add("active");


    document.getElementById(
        "chatStudent"
    ).innerText = studentId;


    document.getElementById(
        "chatSubtitle"
    ).innerText = "CDC Communication";


    displayConversation();

}


/* ==========================================
            DISPLAY CONVERSATION
========================================== */

function displayConversation() {

    const container =
        document.getElementById(
            "messagesContainer"
        );

    if (!container) return;

    container.innerHTML = "";


    const conversation =
        allMessages.filter(
            message =>
                message.studentId ===
                selectedStudentId
        );


    if (conversation.length === 0) {

        container.innerHTML = `
            <div class="empty-chat">
                <p>No messages yet.</p>
            </div>
        `;

        return;
    }


    conversation.forEach(message => {

        const messageClass =
            message.sender === "CDC"
                ? "sent"
                : "received";


        const time =
            message.sentAt
                ? new Date(
                    message.sentAt
                ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                })
                : "";


        container.innerHTML += `
            <div class="message ${messageClass}">

                <p>
                    ${message.message}
                </p>

                <span>
                    ${time}
                </span>

            </div>
        `;

    });


    autoScroll();

}


/* ==========================================
            SEND CDC REPLY
========================================== */

function setupSendButton() {

    const input =
        document.getElementById(
            "messageInput"
        );

    const send =
        document.getElementById(
            "sendBtn"
        );


    if (!input || !send) return;


    send.addEventListener(
        "click",
        sendCDCMessage
    );


    input.addEventListener(
        "keypress",
        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                sendCDCMessage();

            }

        }
    );

}


/* ==========================================
            SEND MESSAGE FUNCTION
========================================== */

async function sendCDCMessage() {

    const input =
        document.getElementById(
            "messageInput"
        );


    const text =
        input.value.trim();


    if (!selectedStudentId) {

        alert("Please select a student first.");

        return;

    }


    if (text === "") return;


    const messageData = {

        studentId: selectedStudentId,

        mentorId: null,

        receiverType: "CDC",

        sender: "CDC",

        message: text

    };


    try {

        const response = await fetch(
            "http://localhost:8080/messages/send",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(messageData)
            }
        );


        if (!response.ok) {

            throw new Error(
                "Message sending failed"
            );

        }


        input.value = "";


        await loadCDCMessages();


        displayConversation();


    } catch (error) {

        console.log(
            "Error sending CDC message:",
            error
        );

        alert("Message Failed");

    }

}


/* ==========================================
            AUTO SCROLL
========================================== */

function autoScroll() {

    const messages =
        document.querySelector(
            ".messages"
        );


    if (!messages) return;


    messages.scrollTop =
        messages.scrollHeight;

}