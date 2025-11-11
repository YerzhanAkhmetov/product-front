import './styles/index.scss'
const form = {
    // email: document.getElementById('email'),
    password: document.getElementById('password-auth'),
    name: document.getElementById('name-auth'),
    button: document.querySelector('.button-auth'),
    inputs: document.querySelectorAll('input-auth')
}

form.password.oninput = (e) => {
    const { value } = e.target;
    if (value) {
        form.password.classList.add('filed')
    } else {
        form.password.classList.remove('filed')
    }
    checkFormInput()
}
form.name.oninput = (e) => {
    const { value } = e.target;
    if (value) {
        form.name.classList.add('filed')
    } else {
        form.name.classList.remove('filed')
    }
    checkFormInput()
}
// событие для input


function checkFormInput() {
    const nameValue = form.name.getElementsByTagName('input')[0].value;
    // const emailValue = form.email.getElementsByTagName('input')[0].value;
    const passwordValue = form.password.getElementsByTagName('input')[0].value;
    if (nameValue && passwordValue) {
        form.button.classList.remove('disable')
    } else {
        form.button.classList.add('disable')
    }
}


form.button.onclick = (e) => {
    // получаем значения input
    const nameValue = form.name.getElementsByTagName('input')[0].value;
    // const emailValue = form.email.getElementsByTagName('input')[0].value;
    const passwordValue = form.password.getElementsByTagName('input')[0].value;
    const localStorageValue = JSON.parse(localStorage.getItem("auth"));
    // console.log(localStorageValue);
    if (localStorageValue === null) {
        alert('Ошибка авториизации, пожалуйста зарегистрируйтесь!')
    } else
        if (nameValue && passwordValue == localStorageValue.password) {
            if (isNaN(passwordValue)) {
                alert('Пароль должен состоять только из чисел!!')

            } else {
                alert("Вы успешно вошли!")
                form.name.getElementsByTagName('input')[0].value = "";
                // form.email.getElementsByTagName('input')[0].value = "";
                form.password.getElementsByTagName('input')[0].value = "";
                form.name.classList.remove('filed')
                // form.email.classList.remove('filed')
                form.password.classList.remove('filed')
                form.button.classList.add('disable')
                // window.open('admin.html')

                window.location.href = 'admin.html';

            }

        } else {

            alert('Пароль или логин не совпадают!')
        }


}

const exitBtn = document.querySelector('.header-nav-icons-exit');
exitBtn.addEventListener('click', function () {
    localStorage.removeItem("auth");
});