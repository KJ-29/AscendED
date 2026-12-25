/* ==========================================
        CDC SETTINGS
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    updateProfile();

    changePassword();

    toggleNotifications();

    saveSettings();

    resetSettings();

    animateCards();

});



function updateProfile(){

    const button=document.querySelector(".update-btn");

    if(!button) return;

    button.addEventListener("click",function(){

        this.disabled=true;

        this.innerHTML="Updating...";

        setTimeout(()=>{

            this.innerHTML="Updated ✓";

            this.style.background="#16A34A";

            this.style.color="#fff";

        },1200);

    });

}



function changePassword(){

    const button=document.querySelector(".password-btn");

    if(!button) return;

    button.addEventListener("click",()=>{

        const password=document.querySelector("#newPassword");

        const confirm=document.querySelector("#confirmPassword");

        if(!password || !confirm){

            alert("Password fields not found.");

            return;

        }

        if(password.value!==confirm.value){

            alert("Passwords do not match.");

            return;

        }

        alert("Password Updated Successfully.");

    });

}



function toggleNotifications(){

    const toggles=document.querySelectorAll('input[type="checkbox"]');

    toggles.forEach(toggle=>{

        toggle.addEventListener("change",()=>{

            console.log(

                "Notification Preference :",

                toggle.checked

            );

        });

    });

}



function saveSettings(){

    const button=document.querySelector(".save-btn");

    if(!button) return;

    button.addEventListener("click",function(){

        this.disabled=true;

        this.innerHTML="Saving...";

        setTimeout(()=>{

            this.innerHTML="Saved ✓";

            this.style.background="#16A34A";

            this.style.color="#fff";

        },1000);

    });

}


function resetSettings(){

    const button=document.querySelector(".reset-btn");

    if(!button) return;

    button.addEventListener("click",()=>{

        const result=confirm(

            "Reset all settings?"

        );

        if(result){

            location.reload();

        }

    });

}



const logout=document.querySelector(".logout-btn");

if(logout){

    logout.addEventListener("click",()=>{

        const result=confirm(

            "Logout from CDC?"

        );

        if(result){

            window.location.href="index.html";

        }

    });

}


// const theme=document.querySelector(".theme-btn");

// if(theme){

//     theme.addEventListener("click",()=>{

//         document.body.classList.toggle("dark");

//     });

// }



function animateCards(){

    const cards=document.querySelectorAll(".card");

    cards.forEach((card,index)=>{

        card.style.opacity="0";

        card.style.transform="translateY(20px)";

        setTimeout(()=>{

            card.style.transition=".4s";

            card.style.opacity="1";

            card.style.transform="translateY(0)";

        },index*100);

    });

}




const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-4px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});
