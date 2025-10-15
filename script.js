document.addEventListener("DOMContentLoaded", function(){
const form = document.getElementById('singupform')

form.addEventListener('submit',function(event){
        event.preventDefault();   

    validateForm();
    })

document.getElementById('but').addEventListener('click',validateForm)

function validateForm(){
    
    const username = document.getElementById('username')
    username.value.trim()
    // const email = document.getElementById('email')
    // email.value.trim()
    // const pasword = document.getElementById('pasword')
    // pasword.value.trim()
    // const age = document.getElementById('age')
    // age.value.trim()
    // const Cpassword = document.getElementById('Cpassword')
    // Cpassword.value.trim()
    document.getElementById('error-uesrname').textContent = ' '



if(username.length < 3){
    document.getElementById('error-uesrname').textContent = 'Texte insuffisant'
}
}
})
