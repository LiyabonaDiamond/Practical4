document.getElementById("submit").addEventListener("click", function(event){
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let age=document.getElementById("age").value;
    let results= document.getElementById("results")


    if(name === "" || email === "" || password === "" || age === ""){
        alert("Please Fill In all fields");
        return;

    }
    else if(name.length < 3){
        alert("Name must have 3 or mor characters");
        return;
    }
    else if (password.length < 8){
        ("Password must contain 8 or more characters");
        return;
    }
    else if(!email.includes("@")){
        alert("Incorrect email format");
        return;
    }
    else if(age<0){
        alert("Enter a valid age");
        return;
    }
    else{
        results.innerHTML= "Name:" + name + "<br>" + "Email:" + email +"<br>" + "Age" + age;
    }
})