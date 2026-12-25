/* ==============================
   ASCENDED COMMON JAVASCRIPT
============================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeSidebar();

    initializeLogout();

    initializeInputs();

    greeting();

});


/* ==============================
   ACTIVE SIDEBAR
============================== */

function initializeSidebar(){

    const currentPage = window.location.pathname.split("/").pop();

    const links = document.querySelectorAll(".sidebar nav a");

    links.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")===currentPage){

            link.classList.add("active");

        }

    });

}


/* ==============================
   LOGOUT
============================== */

function initializeLogout(){

    const logout=document.querySelector(".logout");

    if(!logout) return;

    logout.addEventListener("click",function(e){

        const confirmLogout=confirm("Are you sure you want to logout?");

        if(!confirmLogout){

            e.preventDefault();

        }

    });

}


/* ==============================
   INPUT FOCUS
============================== */

function initializeInputs(){

    const inputs=document.querySelectorAll("input, textarea, select");

    inputs.forEach(input=>{

        input.addEventListener("focus",()=>{

            input.parentElement.classList.add("focused");

        });

        input.addEventListener("blur",()=>{

            input.parentElement.classList.remove("focused");

        });

    });

}


/* ==============================
   GREETING
============================== */

function greeting(){

    const title=document.querySelector(".topbar h1");

    if(!title) return;

    const hour=new Date().getHours();

    let greet="";

    if(hour<12){

        greet="Good Morning";

    }

    else if(hour<17){

        greet="Good Afternoon";

    }

    else{

        greet="Good Evening";

    }

    console.log(greet);

}


/* ==============================
   TOAST
============================== */

function showToast(message){

    const toast=document.createElement("div");

    toast.className="toast";

    toast.innerText=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },300);

    },2500);

}


/* ==============================
   BUTTON RIPPLE
============================== */

const buttons=document.querySelectorAll("button");

buttons.forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        ripple.style.left=e.offsetX+"px";

        ripple.style.top=e.offsetY+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});