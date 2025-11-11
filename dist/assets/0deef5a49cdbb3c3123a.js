import './styles/index.scss'
const formReg = {
    // email: document.getElementById('email'),
    password: document.getElementById('password-register'),
    name: document.getElementById('name-register'),
    button: document.querySelector('.button-register'),
    inputs: document.querySelectorAll('input-register')
}



// событие для input
// form.email.oninput = (e) => {
//     const { value } = e.target;
//     if (value) {
//         form.email.classList.add('filed')
//     } else {
//         form.email.classList.remove('filed')
//     }
//     checkFormInput()
// }
formReg.password.oninput = (e) => {
    const { value } = e.target;
    if (value) {
        formReg.password.classList.add('filed')
    } else {
        formReg.password.classList.remove('filed')
    }
    checkFormInput()
}
formReg.name.oninput = (e) => {
    const { value } = e.target;
    if (value) {
        formReg.name.classList.add('filed')
    } else {
        formReg.name.classList.remove('filed')
    }
    checkFormInput()
}
// событие для input


function checkFormInput() {
    const nameValue = formReg.name.getElementsByTagName('input')[0].value;
    console.log(nameValue);


    // const emailValue = form.email.getElementsByTagName('input')[0].value;
    const passwordValue = formReg.password.getElementsByTagName('input')[0].value;
    console.log(passwordValue);
    if (nameValue && passwordValue) {
        formReg.button.classList.remove('disable')
    } else {
        formReg.button.classList.add('disable')
    }
}


formReg.button.onclick = (e) => {
    // получаем значения input
    const nameValue = formReg.name.getElementsByTagName('input')[0].value;
    // const emailValue = form.email.getElementsByTagName('input')[0].value;
    const passwordValue = formReg.password.getElementsByTagName('input')[0].value;
    console.log("1");
    if (nameValue && passwordValue) {
        if (isNaN(passwordValue)) {
            alert('Пароль должен состоять только из чисел!!')
        } else {

            let objRegister = {
                name: nameValue,
                password: passwordValue
            }
            localStorage.setItem("auth", JSON.stringify(objRegister));
            // localStorage.setItem(formReg.name.getElementsByTagName('input')[0].value, formReg.password.getElementsByTagName('input')[0].value);
            alert("Вы успешно зарегистрировались!")
            formReg.name.getElementsByTagName('input')[0].value = "";
            // form.email.getElementsByTagName('input')[0].value = "";
            formReg.password.getElementsByTagName('input')[0].value = "";
            formReg.name.classList.remove('filed')
            // form.email.classList.remove('filed')
            formReg.password.classList.remove('filed')
            formReg.button.classList.add('disable')
            // window.open('admin.html')

            window.location.href = 'auth.html';

        }

    } else {

        alert('Пусто')
    }


}