 let passBox= document.querySelector('.passBox')
 let uppercase= document.querySelector('#uppercase')
  let lowercase= document.querySelector('#lowercase')
 let numbers= document.querySelector('#numbers')
 let button= document.querySelector(".genBtn")
let copyIcon=document.querySelector("#copyIcon")
let symbols=document.querySelector("#symbols")
 let inputSlider=document.querySelector("#inputSlider")
  let sliderValue=document.querySelector("#sliderValue")
   sliderValue.textContent=inputSlider.value;
   inputSlider.addEventListener("input", function(){
       sliderValue.textContent=inputSlider.value;
   })
   button.addEventListener("click",function(){
    passBox.value=generatePassword();
   })
   let lowerChars="abcdefghijklmnopqrstuvwxyz"
let upperChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let allNumbers="0123456789";
 let allSymbols="~!@#$%^&*"
   //Function to generate Password
    function generatePassword(){
     let genPassword="";
     let allChars="";
     allChars+=lowercase.checked ? lowerChars : ""
     allChars+=uppercase.checked ? upperChars : ""  
     allChars+=numbers.checked ? allNumbers : "" 
     allChars+=symbols.checked ? allSymbols : "";
      if(allChars== ""|| allChars.length == 0)
       {
        return genPassword;
       }
        let i=1;
         while(i<=inputSlider.value){
             genPassword+=allChars.charAt(Math.floor(Math.random()* allChars.length));
            i++;
         }
           return genPassword;
    }
    copyIcon.addEventListener('click',function(){
        if(passBox.value!== "" || passBox.value.length>=1){
  navigator.clipboard.writeText(passBox.value)
 copyIcon.innerHTML = '✔️';
  copyIcon.title= "Password Copied";
        }
        setTimeout(()=>{
     copyIcon.innerHTML="content_copy"
       copyIcon.title= "";
        },3000)
    })