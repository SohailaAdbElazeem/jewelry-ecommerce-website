 //  Search Form
 let searchFrom=document.querySelector('.search-form');
 document.querySelector("#search-btn").onclick=()=>{
        searchFrom.classList.toggle('active');
        shoppingCart.classList.remove('active');
        loginForm.classList.remove('active');
        navbar.classList.remove('active');
 }

//  /Cart Shopping

let shoppingCart=document.querySelector('.shopping-cart');
document.querySelector("#cart-btn").onclick=()=>{
       shoppingCart.classList.toggle('active');
       searchFrom.classList.remove('active');
        loginForm.classList.remove('active');
       navbar.classList.remove('active');
}

//  Login form

let loginForm=document.querySelector('.login-form');
document.querySelector("#login-btn").onclick=()=>{
       loginForm.classList.toggle('active');
       searchFrom.classList.remove('active');
       shoppingCart.classList.remove('active');
        navbar.classList.remove('active');
}

// menu bar 
let navbar=document.querySelector('.navbar');
document.querySelector("#menu-btn").onclick=()=>{
    navbar.classList.toggle('active');
    searchFrom.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
 }
window.onscroll=()=>{
    searchFrom.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active')
    navbar.classList.remove('active')
}