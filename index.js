/*const loginform=document.getElementById("submit")
const usernamr=document.getElementById("user")
const password=document.getElementById("pass")*/
document.getElementById("submit").addEventListener("submit",function(event){
    event.preventDefault();
    let username = document.getElementById("user").value.trim();
    let password = document.getElementById("pass").value.trim();
    let isvalid = true;
    if (username==""){
        document.getElementById('usererror').innerHTML ="username is rquired";
        isvalid=false;
    }else{
        document.getElementById('usererror').innerHTML ="";
    }
    if (password.length<6){
        document.getElementById('passerror').innerHTML ="Password must be atleast 6 characters";
        isvalid=false;
    }else{
        document.getElementById('passerror').innerHTML ="";
    }
    if(isvalid){
        alert("validation successful");
    }

})