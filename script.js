console.log("hello world");
let signUpBtn = document.querySelector('.signupbtn');
let signInBtn = document.querySelector('.signinbtn');
let title = document.querySelector('.title');
let underline = document.querySelector('.underline');
let nameInput = document.querySelector('.input_name');

let text = document.querySelector('.text'); 

signInBtn.addEventListener('click',()=>{
nameInput.style.maxHeight = '0'; 
title.innerHTML = 'sign in';
signUpBtn.classList.add('disable');
signInBtn.classList.remove('disable');
underline.style.transform = 'translatex(35px)';
text.innerHTML = 'Lost password';
});
signUpBtn.addEventListener('click',()=>{
    nameInput.style.maxHeight = '60px'; 
    title.innerHTML = 'sign up';
    signUpBtn.classList.remove('disable');
    signInBtn.classList.add('disable');
    underline.style.transform = 'translatex(0)';
    text.innerHTML = 'password suggestions';
    });
