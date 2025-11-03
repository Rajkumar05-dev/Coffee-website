const form=document.getElementById("registerform");
const nameInput=document.getElementById("name");
const emailInput= document.getElementById("email");
const  passwordInput=document.getElementById("password")
// const confrimpassword=document.getElementById("confirm-password")
form.addEventListener("submit",(e)=>{
  e.preventDefault();

  let isValid=true;

  if (nameInput.value.trim()==="") {
    showError(nameInput,"Name is required")
    isValid=false;
  }else{
clearError(nameInput)
  }

  if(!validateEmail(emailInput.value)){
    showError(emailInput,"Enter a valid email");
    isValid=false;
}else{
    clearError(emailInput)
  }

  if(!validatePassword(passwordInput.value)){
    showError(passwordInput,"Password must be 8+char,include number & Specail char");
    isValid=false;
  }else{
    clearError(passwordInput)
  }

  if(isValid){
    alert("Register sucessful!")
    form.reset();
  };
})
function showError(input,message){
  const error=input;
  error.textContent = message;
}
function clearError(input){
  const error=input  ;
  error.textContent="";
}
function validateEmail(email){
  const re=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 return re.test(email)
}
function validatePassword(email){
  const re=/^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
  return re.test(password)
}
///a
// <!-- <div class="mb-3">
//         <label for="confirm-password" class="form-label">Confirm Password</label>
//         <input type="password" id="confirm-password" class="form-control" placeholder="Re-enter your password" required>
//       </div> -->
///Add toi cart
