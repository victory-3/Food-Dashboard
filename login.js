let SubmitBtn = document.querySelector('.submit button')

SubmitBtn.addEventListener('click', function() {
    let errorBox1 = document.querySelector('.error1')
    let errorBox2 = document.querySelector('.error2')
    let errorBox3 = document.querySelector('.error3')

    let name = document.forms["myform"]["name"].value;
    if(name === null || name === "") {
        event.preventDefault();
        errorBox1.innerText = 'Username is required!';
    }
    else {
        errorBox1.innerText = '';
    }

    let email = document.forms["myform"]["email"].value;
    if(email === null || email === "") {
        event.preventDefault();
        errorBox2.innerText = 'Enter a valid email!';
    }
    else {
        errorBox2.innerText = '';
    }

    let number = document.forms["myform"]["number"].value;
    if(number === null || number === "") {
        event.preventDefault();
        errorBox3.innerText = 'Enter a valid number!';
    }
    else if(number.length < 11) {
        event.preventDefault();
        errorBox3.innerText = 'Invalid number!';
    }
    else {
        errorBox3.innerText = '';
    }
});
