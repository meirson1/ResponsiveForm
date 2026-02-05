const form = document.querySelector('#leadForm');
const successOverlay = document.querySelector('#successOverlay');
const closeBtn = document.querySelector('#closeSuccess');

function validateForm(e) {
    if(e) e.preventDefault();
    
    let isValid = true;
    
    const nameInput = document.getElementById('fullName');
    const nameError = nameInput.parentElement.querySelector('.error-message');
    if (nameInput.value.length < 2) {
        nameInput.parentElement.classList.add('error');
        isValid = false;
    } else {
        nameInput.parentElement.classList.remove('error');
    }

    const phoneInput = document.getElementById('phone');
    const phoneRegex = /^05\d{8}$/;
    if (!phoneRegex.test(phoneInput.value)) {
        phoneInput.parentElement.classList.add('error');
        isValid = false;
    } else {
        phoneInput.parentElement.classList.remove('error');
    }

    const emailInput = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        emailInput.parentElement.classList.add('error');
        isValid = false;
    } else {
        emailInput.parentElement.classList.remove('error');
    }

    const showroom = document.getElementById('showroom');
    if (showroom.value === "") {
        showroom.parentElement.classList.add('error');
        isValid = false;
    } else {
        showroom.parentElement.classList.remove('error');
    }

    if (isValid) {
        console.log("Form submitted successfully");
        successOverlay.classList.remove('hidden');
        form.reset();
    }
}

const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('input', function() {
        this.parentElement.classList.remove('error');
    });
});

form.addEventListener('submit', validateForm);

closeBtn.addEventListener('click', function() {
    successOverlay.classList.add('hidden');
});
