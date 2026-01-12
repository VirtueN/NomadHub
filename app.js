const loader=document.getElementById("loader");
const splashScr= document.getElementById("splash");
const firstScr= document.getElementById("firstScreen");
const btnTwo=document.getElementById("btnTwo");
const login=document.getElementById("login");
const btnOne= document.getElementById("btnOne");
const Signup= document.getElementById("Signup");
const enhance=document.getElementById("enhanceExperience");
const leadToEnhance=document.getElementById("leadToEnhance");
const googleBtn=document.getElementById("googleBtn");
const facebookBtn=document.getElementById("facebookBtn");
const googleLogin=document.getElementById("googleLogin");
const facebookLogin=document.getElementById("facebookLogin");

splashScr.style.display="none";
loader.style.display="flex";

window.addEventListener("load",(e)=>{
     e.preventDefault();
     setTimeout(()=>{
          splashScr.style.display="flex";
          loader.style.display="none";
     },2000);

     setTimeout(()=>{
     splashScr.style.display="none";
     firstScr.style.display="flex";
 },4000);;

 btnTwo.addEventListener("click",()=>{
     login.style.opacity="1";
     login.style.display= "flex";
     login.style.transform="scale(.9)";
     loader.style.display="none";
     firstScr.style.display="none";
     Signup.style.display="none";
     
});
});

btnOne.addEventListener("click",()=>{     

     btnOne.style.background="#1E40AF";
     firstScr.style.display="none";
     splashScr.style.display="none";
     Signup.style.display="flex";
     Signup.style.opacity="1";
     Signup.style.transform="scale(.9)";
     loader.style.display="none";
});
const signUp=document.getElementById("signUp");
signUp.addEventListener("submit",(e)=>{
     e.preventDefault();     

     const signUpPass=document.getElementById("signUpPass");
     const name= document.getElementById("name");
     const email=document.getElementById("email");
     const minPass=document.getElementById("minP");

 if(name.value.trim()==="" 
 || email.value.trim()==="" ||
  signUpPass.value.trim()===""){
     alert("All fields must be filled!");
     return;
     }
     if(signUpPass.value.length<9){
          minPass.style.opacity="1";
          minPass.style.animation="min 5s";
          signUpPass.style.borderColor="red";
          return;
     }
     else{
     minPass.style.opacity="0";
     signUpPass.style.borderColor="transparent";
     }

     enhance.style.opacity="1";
     Signup.style.display="none";
     firstScr.style.display="none";
     login.style.display="none";

});

const loginForm=document.getElementById("loginForm");
loginForm.addEventListener("submit",(e)=>{
         e.preventDefault(); 
         const loginEmail=document.getElementById("loginEmail");
         const loginPass=document.getElementById("loginPass");
         const loginPassMsg=document.getElementById("loginPassMsg");

         if(loginEmail.value.trim()===""|| loginPass.value.trim()===""){
          alert("Email and Password cannot be empty!");
          return;
         }
         if(loginPass.value.length<9){
          loginPassMsg.classList.add("acti");
          loginPass.value="";
          return;
     }
     else{
          loginPassMsg.classList.remove("acti");
     }
     });
     
document.getElementById("leadToLogin").addEventListener("click",()=>{

     login.style.opacity="1";
     login.style.display= "flex";
     login.style.transform="scale(1)";
     Signup.style.display="none";
});

     login.addEventListener("submit",(e)=>{
         e.preventDefault(); 

     const loginPass=document.getElementById("loginPass");
     const minPass= document.querySelector(".min");
     
     if(loginPass.value.length < 9){
     minPass.classList.add("acti");
     loginPass.value="";
     }
     else{
     minPass.classList.remove("activ"); 
     }

     });

leadToEnhance.addEventListener("click",()=>{
     enhance.style.opacity="1";
     Signup.style.display="none";
     firstScr.style.display="none";
     login.style.display="none";
})

