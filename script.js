// let localStrVal = localStorage.getItem("users");

// let users = [];

// if(localStrVal){
//     users = JSON.parse(localStrVal);
// }

// // 🔹 Signup Function
// function registerUser(){
//     let userName = document.getElementById("userName").value;
//     let userEmail = document.getElementById("userEmail").value;
//     let userPassword = document.getElementById("userPassword").value;

//     // Check if email already exists
//     for(let i = 0; i < users.length; i++){
//         if(users[i].email == userEmail){
//             alert("Already Register Account on this Email");
//             return;
//         }
//     }

//     // Password Regex
//     let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     if(regex.test(userPassword)){

//         let userObj = {
//             name: userName,
//             email: userEmail,
//             password: userPassword
//         };

//         users.push(userObj);

//         localStorage.setItem("users", JSON.stringify(users));

//         alert("Signup Successful!");

//         // Optional redirect to login
//         window.location.href = "login.html";

//     }else{
//         document.getElementById("helperText").innerText =
//         "Weak Password! Use uppercase, lowercase, number, special character & 8+ length";
//     }
// }

// // 🔹 Login Function
// function loginUser(){
//     let userEmail = document.getElementById("userEmail").value;
//     let userPassword = document.getElementById("userPassword").value;

//     let currentUser = null;

//     for(let i = 0; i < users.length; i++){
//         if(users[i].email == userEmail){
//             currentUser = users[i];
//             break;
//         }
//     }

//     if(currentUser){

//         if(currentUser.password == userPassword){

//             // ✅ Save current user
//             localStorage.setItem("currentUser", JSON.stringify(currentUser));

//             alert("Login Successful!");

//             window.location.href = "dashboard.html";

//         }else{
//             alert("Password did not match");
//         }

//     }else{
//         alert("Account Not Registered with this email");
//     }
// }

let localStr = localStorage.getItem("key");
let userArr = [];
if(localStr){
    userArr = JSON.parse(localStr)
}
function register(){
    let userName = document.getElementById("username").value;
    let userEmail = document.getElementById("useremail").value;
    let userPassword = document.getElementById("userpassword").value;

    for (let i = 0; i < userArr.length; i++){
        if(userArr[i].email == userEmail){
            alert ("Already have an account");
            return;
        }
    }

    let obj = {
        name : userName,
        email : userEmail,
        password : userPassword,
    }
    userArr.push(obj);
    localStorage.setItem("key",JSON.stringify(userArr));

    alert("Signup Successfully");
    window.location.href = "login.html";

}

function login(){
    let userEmail = document.getElementById("userEmail").value;
    let userPassword = document.getElementById("userPassword").value;
    let currentUser = null;

    for(let i = 0; i < userArr.length; i++){
        if(userArr[i].email == userEmail){
            currentUser = userArr[i];
            break;
        }
    }

    if(currentUser){
            if(currentUser.password == userPassword){
                localStorage.setItem("currentUser",JSON.stringify(currentUser));
                alert("Login Successfully");
                window.location.href = "dashboard.html"
            }
            else {
            alert("Password did not match");
        }
    }   
           else {
        alert("Account not registered with this email");
    }
        }