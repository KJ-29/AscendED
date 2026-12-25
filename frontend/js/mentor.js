/* ==========================================
            ASCENDED MENTOR PAGE
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    validatePortfolio();

    validateResume();

    submitReview();

    feedbackHover();

});

/* ==========================================
        RESUME VALIDATION
========================================== */

function validateResume(){

    const resume=document.querySelector('input[type="file"]');

    if(!resume) return;

    resume.addEventListener("change",()=>{

        const file=resume.files[0];

        if(!file) return;

        if(file.type!=="application/pdf"){

            alert("Please upload a PDF resume.");

            resume.value="";

            return;

        }

        if(file.size>5*1024*1024){

            alert("Resume should be less than 5 MB.");

            resume.value="";

            return;

        }

        alert("Resume uploaded successfully.");

    });

}

/* ==========================================
        PORTFOLIO VALIDATION
========================================== */

function validatePortfolio(){

    const portfolio=document.querySelector('input[type="url"]');

    if(!portfolio) return;

    portfolio.addEventListener("blur",()=>{

        if(portfolio.value==="") return;

        try{

            new URL(portfolio.value);

        }

        catch{

            alert("Please enter a valid URL.");

            portfolio.focus();

        }

    });

}

/* ==========================================
        SUBMIT REVIEW
========================================== */

function submitReview(){

    const button=document.querySelector(".submit-btn");

    if(!button) return;

    button.addEventListener("click",(e)=>{

        e.preventDefault();

        const resume=document.querySelector('input[type="file"]');

        const notes=document.querySelector("textarea");

        if(!resume.files.length){

            alert("Please upload your resume.");

            return;

        }

        if(notes.value.trim().length<10){

            alert("Please add review notes.");

            return;

        }

        const original=button.innerHTML;

        button.disabled=true;

        button.innerHTML="Submitting...";

        setTimeout(()=>{

            button.innerHTML="Submitted ✓";

        },1200);

        setTimeout(()=>{

            button.disabled=false;

            button.innerHTML=original;

            alert("Review request submitted successfully.");

        },2200);

    });

}

/* ==========================================
        FEEDBACK EFFECT
========================================== */

function feedbackHover(){

    const feedback=document.querySelectorAll(".feedback-item");

    feedback.forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            item.style.transition=".3s";

            item.style.transform="translateY(-4px)";

        });

        item.addEventListener("mouseleave",()=>{

            item.style.transform="translateY(0)";

        });

    });

}

/* ==========================================
        CONTACT MENTOR
========================================== */

const contact=document.querySelector(".contact-btn");

if(contact){

    contact.addEventListener("click",()=>{

        console.log("Opening Messages...");

    });

}

/* ==========================================
        SESSION HISTORY
========================================== */

const history=document.querySelectorAll(".history-item");

history.forEach((item,index)=>{

    item.style.opacity="0";

    item.style.transform="translateX(-20px)";

    setTimeout(()=>{

        item.style.transition=".4s";

        item.style.opacity="1";

        item.style.transform="translateX(0)";

    },index*180);

});