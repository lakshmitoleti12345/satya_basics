function validateForm(){
     const firstName=document.getElementById('first-name').Value;
      const lastName=document.getElementById('last-name').Value;
      const dob=document.getElementById('dob').Value;
      const age=document.getElementById('age').Value;
      const email=document.getElementById('email').Value;
      const password=document.getElementById('password').Value;
      const confirmpassword=document.getElementById('confirm-password').Value;
}
if(!firstName || !lastName || !dob || !email || !password || !confirmpassword)
    {
        alert("All the fields are Required");
        
}
      return false;
if(password!=confirmpassword){
       alert("password donot match");
       
}
      return false;
if(isPasswordValid(password)){
       alert("password must include atleast one upper case letter,one lowercase letter one number,one special chacter.");
       return false;
}
    return true;
function handleFormSubmission(event){
    if(!validateForm()){
        event.preventDefault();
    }
    else{
        alert("Form Successfully Submitted");
    }
}
function isPasswordValid(password){
    const hasUpperCase=/[A-Z]/.test(password);
    const hasLowerCse=/[a-z]/.test(password);
    const hasNumber=/[0-9]/.test(password);
    const hasSpecialChar=/[!@#$^*()?<>.,:;]/.test(password);
    return hasUpperCase&&hasLowerCse&&hasNumber&&hasSpecialChar;
}
function calculateAge(dob){
    const today=new Date();
    const birthdate=new Date(dob);
    let age=today.getFullYear()- birthdate.getFullYear();
    const monthDiff=today.getMonth()- birthdate.getMonth();
    if(monthDiff< 0||(monthDiff=== 0 && today.getDate()< birthdate.getDate())){
        age--;
    }
      return age;
}
document.getElementById('dob').addEventListener('change',function(){
    const dob =this.value;
    if(dob){
         const age =calculateAge(dob);
document.getElementById('age').value=age;
    }
});
document.querySelector('.application-form').addEventListener('submit',handleFormSubmission);
document.querySelector('.application-form').addEventListener('submit',storeFormDate);
function storeFormData(){
    const formData={
        firstName:document.getElementById('firstName').value,
        lastName:document.getElementById('lasttName').value,
        dob:document.getElementById('dob').value,
        age:document.getElementById('age').value,
        gender:document.querySelector('input[name="gender"]:checked')?.value,
        email:document.getElementById('email').value,
        position:Array.form(document.querySelectorAll('input[name="position"]:checked').map(el=>el.value)),
        languages:Array.form(document.querySelectorAll('input[name="language"]:checked').map(el=>el.value)),
        password:document.getElementById('password').value
    };
    localStorage.setItem('formData'),JSON.stringify((formDta));
}