/* ==========================================
        MENTOR MESSAGES
========================================== */
document.addEventListener("DOMContentLoaded", async ()=>{

    await loadStudents();

    sendMessage();

    quickReplies();

});

const mentorId = localStorage.getItem("mentorId");

let currentStudentId = "";

async function sendMessage() {

    const input =
        document.getElementById("messageInput");

    const send =
        document.querySelector(".send-btn");

    if (!input || !send) return;

    send.addEventListener("click", async () => {

        if (input.value.trim() == "") return;

        const response = await fetch(
            "http://localhost:8080/messages/send",
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    studentId: currentStudentId,

                    mentorId: mentorId,

                    sender: "MENTOR",

                    message: input.value

                })

            }

        );

        if (response.ok) {

            input.value = "";

            await loadMessages();

        }

    });

    input.addEventListener("keypress", async (e)=>{

    if(e.key==="Enter"){

        send.click();

    }

});

}

function switchConversation(){

    const contacts =
    document.querySelectorAll(".chat-user");

    contacts.forEach(contact=>{

        contact.addEventListener("click",()=>{

            contacts.forEach(c=>
                c.classList.remove("active"));

            contact.classList.add("active");

            currentStudentId =
            contact.dataset.student;

            document.getElementById("chatName").innerText =
            contact.querySelector("h4").innerText;

            document.getElementById("chatInfo").innerText =
            contact.querySelector("p").innerText;

            loadMessages().then(() => {
    animateMessages();
});

        });

    });

}



function autoScroll() {

    const messages = document.querySelector(".messages");

    if (!messages) return;

    messages.scrollTop = messages.scrollHeight;

}



function quickReplies() {

    const buttons = document.querySelectorAll(".quick-reply button");

    const input = document.querySelector(".message-box input");

    if (!input) return;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            input.value = button.innerText;

            input.focus();

        });

    });

}

function animateMessages(){

    const chats =
    document.querySelectorAll(".message");

    chats.forEach((chat,index)=>{

        chat.style.opacity="0";

        chat.style.transform="translateY(15px)";

        setTimeout(()=>{

            chat.style.transition=".35s";

            chat.style.opacity="1";

            chat.style.transform="translateY(0)";

        },index*80);

    });

}




const notify = document.querySelector(".notify");

if (notify) {

    notify.addEventListener("click", () => {

        alert(

            `New Messages

• Khushi Jain sent an updated resume.

• Aarav requested review.

• CDC sent a reminder.`

        );

    });

}


async function loadMessages() {

    const response = await fetch(
        `http://localhost:8080/messages/conversation?studentId=${currentStudentId}&mentorId=${mentorId}`
    );

    if(!response.ok){
    return;
}



    const messages = await response.json();

    const container =
document.getElementById("messagesContainer");

if(!container) return;

    container.innerHTML = "";

    messages.forEach(msg => {

        container.innerHTML += `

<div class="message ${msg.sender === "MENTOR"
                ?
                "sent"
                :
                "received"
            }">

<div class="bubble">

<p>${msg.message}</p>

<span>
${new Date(msg.sentAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })}
</span>

</div>

</div>

`;

    });


autoScroll();

}

async function loadStudents() {

    const mentorId =
        localStorage.getItem("mentorId");

    const response = await fetch(
        `http://localhost:8080/students/mentor/${mentorId}`);

    const students =
        await response.json();

    const list =
        document.getElementById("studentList");

    list.innerHTML = `

<div class="search">

<input type="text"
placeholder="Search student">

</div>

`;

    students.forEach((student, index) => {

        list.innerHTML += `

<div class="chat-user ${index === 0 ? "active" : ""}"
data-student="${student.studentId}">

<img src="../images/iconn.svg">

<div>

<h4>${student.fullName}</h4>

<p>${student.department} • Year ${student.year}</p>

</div>

</div>

`;

    });

    if (students.length > 0) {

    currentStudentId = students[0].studentId;

    document.getElementById("chatName").innerText =
        students[0].fullName;

    document.getElementById("chatInfo").innerText =
        `${students[0].department} • Year ${students[0].year}`;

}

    switchConversation();

await loadMessages();

const search = document.querySelector(".search input");

if (search) {

    const contacts =
        document.querySelectorAll(".chat-user");

    search.addEventListener("keyup", () => {

        const value = search.value.toLowerCase();

        contacts.forEach(contact => {

            const text = contact.innerText.toLowerCase();

            contact.style.display = text.includes(value)

                ? "flex"

                : "none";

        });

    });

}

}

setInterval(()=>{

    if(currentStudentId){

        loadMessages();

    }

},10000);