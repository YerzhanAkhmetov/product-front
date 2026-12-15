import './styles/index.scss'
import { escapeHtml } from './utils/escapeHtml.js'
document.addEventListener("DOMContentLoaded", () => {
    let objAuth = JSON.parse(localStorage.getItem("auth"));
    // ⚠️ Это не защита (нет серверной авторизации) — только чтобы страница не падала без входа
    if (!objAuth || !objAuth.name) {
        window.location.href = 'auth.html';
        return;
    }
    document.querySelector(".header-nav-icons-admin").innerText = objAuth.name;
    getProducts();
})



//функ сохранения в локалсторедж
function saveLocalstorage(data) {
    let arrayData = JSON.parse(localStorage.getItem("allEntries"));
    if (arrayData == null) arrayData = [];
    arrayData.push(data);
    localStorage.setItem("allEntries", JSON.stringify(arrayData));
}




//Получение всех товаров
async function getProducts() {
    let response = await fetch('http://localhost:5555/api/products');
    if (response.ok) { // если HTTP-статус в диапазоне 200-299
        // получаем тело ответа 
        let data = await response.json();
        // console.log(data);
        let counter = 1;
        data.forEach(element => {
            createProductDiv(counter, element._id, element.name, element.price, element.description, element.category, element.productImage, '.section-products')
            counter++;
        });
    } else {
        alert("Ошибка HTTP: " + response.status);
    }
}

function createProductDiv(counter, id, name, price, description, category, productImage, parentSelector) {
    const editImage = require('./images/edit.png');
    const deleteImages = require('./images/delete.png');
    const element = document.createElement("div");
    element.className = "section-product";
    element.id = `${id}`;
    element.innerHTML = `
        <div class="section-product-id">${counter}</div>
        <div class="section-product-name">${escapeHtml(name)}</div>
        <div class="section-product-detail">
            <div class="section-product-category">${escapeHtml(category)}</div>
            <div class="section-product-price">${escapeHtml(price)}</div>
            <div class="section-product-btns">
                <img src=${editImage} alt="" class="section-product-btns-edit">
                <img src=${deleteImages} alt="" class="section-product-btns-delete">
            </div>
        </div>
  `;
    document.querySelector(parentSelector).append(element);
    element.querySelector(".section-product-btns-edit").addEventListener("click", handleItemEdit);
    element.querySelector(".section-product-btns-delete").addEventListener("click", handleItemDeleteClick);
}


////Модальное окно 
// const openModalBtn = document.getElementById('openModalBtn');
const modal = document.getElementById('myModal');
const closeBtn = document.getElementsByClassName('close')[0];
closeBtn.addEventListener('click', function () {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector(".shop").style.display = "flex";
    //очищаем
    const name = document.querySelector('.name');
    const category = document.querySelector('.category');
    const description = document.querySelector('.description');
    const price = document.querySelector('.price');
    const image = document.getElementById('preview-image');
    const updateimage = document.querySelector('.file-image');
    name.id = ""
    name.value = "";
    category.value = "";
    description.innerText = "";
    price.value = 0;
    image.src = "";
    updateimage.value = '';

});

// Обработчик для закрытия модального окна при клике за его пределами
window.addEventListener('click', function (event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        // document.querySelector('.name').value = "";
        // document.querySelector('.description').value = "";
        // document.querySelector('.category').value = "";
        // document.querySelector('.price').value = "";
        // document.getElementById("update-image").value = '';
        // document.getElementById("preview-image").src = "";
    }
    if (event.target === modalAdd) {
        modalAdd.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.querySelector('.name-add').value = "";
        document.querySelector('.description-add').value = "";
        document.querySelector('.category-add').value = "";
        document.querySelector('.price-add').value = "";
        document.getElementById("update-image-add").value = '';
        document.getElementById("preview-image-add").src = "";
    }
});

function handleItemEdit(e) {
    openModal(e)
}
function openModal(e) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    getProduct(e);
}


//Получение товарапо id
async function getProduct(e,) {
    let response = await fetch('http://localhost:5555/api/products/' + String(e.target.closest('.section-product').id));
    if (response.ok) { // если HTTP-статус в диапазоне 200-299
        // получаем тело ответа 
        let data = await response.json();
        // console.log(data);
        const name = document.querySelector('.name');
        const category = document.querySelector('.category');
        const description = document.querySelector('.description');
        const price = document.querySelector('.price');
        const image = document.getElementById('preview-image');
        data.forEach(element => {
            name.id = element._id;
            name.value = element.name;
            category.value = element.category;
            description.innerText = element.description;
            price.value = parseInt(element.price);
            image.src = element.productImage;
        });
    } else {
        alert("Ошибка HTTP: " + response.status);
    }
}

//Модальное окно Изменение товара отображение картинки при выборе в модальном окне-+
const previewInput = document.getElementById('update-image');
previewInput.addEventListener('change', function () {
    readImage(this);
});
function readImage(input) {
    if (input.files && input.files[0]) {
        let reader = new FileReader();
        reader.onload = function (e) {
            let previewImage = document.getElementById('preview-image');
            previewImage.src = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    } else {
        let previewImage = document.getElementById('preview-image');
        previewImage.src = "";
        input.files = "";
        // input.value = "";
    }
}

//кнопка UPDATE на модальном окне 
const btnUpdate = document.querySelector(".btn-update");
btnUpdate.addEventListener('click', function () {
    const name = document.querySelector('.name');
    let nameId = name.id
    const description = document.querySelector('.description');
    const category = document.querySelector('.category');
    const price = document.querySelector('.price');
    // const image = document.getElementById('preview-image');
    const fileInput = document.getElementById("update-image");

    const url = 'http://localhost:5555/api/products/' + String(nameId);
    const formData = new FormData();
    const imageFile = fileInput.files[0];
    //если нет картинки то отправляем true
    if (fileInput.files.length > 0) {
        formData.append('productImage', imageFile);
    } else {
        formData.append('imageEmty', true);
    }
    formData.append('name', name.value);
    formData.append('category', category.value);
    formData.append('description', description.innerText);
    formData.append('price', price.value);
    //асинхрон Update на сервер
    editPosts(url, formData);
    // location.reload();
})

async function editPosts(url, formData) {
    await fetch(url, {
        method: 'PUT',
        body: formData
    })
        .then(response => {
            if (response.ok) {
                alert("Товар успешно изменен")
                location.reload();
            } else {
                console.error('Ошибка при выполнении запроса:', response.status);
            }
        })
        .catch(error => {
            console.error('Ошибка при выполнении запроса:', error);
        });
}


//Удаление 
function handleItemDeleteClick(event) {
    console.log(event.target.parentNode.parentNode.parentNode.id)
    deleteProduct(event.target.parentNode.parentNode.parentNode.id)
    event.target.parentNode.parentNode.parentNode.remove()
}
async function deleteProduct(prodID) {
    console.log(prodID)
    const url = 'http://localhost:5555/api/products/' + String(prodID);
    console.log(`${url}${prodID}`)
    await fetch(url, {
        method: 'DELETE'
    })
        .then(response => {
            if (response.ok) {
                alert("Товар успешен удален!")
                console.log('Запрос на удаление успешно выполнен');
            } else {
                console.error('Ошибка при выполнении запроса на удаление:', response.status);
            }
        })
        .catch(error => {
            console.error('Ошибка при выполнении запроса на удаление:', error);
        });
}


// http://localhost:5555/api/products


//Открытие моадльного окна товара
const modalAdd = document.getElementById('myModalAdd');
console.log(modalAdd);
let btnAdd = document.querySelector('.section-products-add-btn');
btnAdd.addEventListener('click', openModalAdd)
function openModalAdd() {
    modalAdd.style.display = 'block';
    document.body.style.overflow = 'hidden';
}
//Добавление товара
let btnSend = document.querySelector('.btn-add');
btnSend.addEventListener('click', addProductElement)
function addProductElement() {
    const url = 'http://localhost:5555/api/products';
    const formData = new FormData();
    const name = document.querySelector('.name-add');
    const description = document.querySelector('.description-add');
    const category = document.querySelector('.category-add');
    const price = document.querySelector('.price-add');
    const fileInput = document.getElementById("update-image-add");
    const imageFile = fileInput.files[0];

    formData.append('name', name.value);
    formData.append('description', description.value);
    formData.append('category', category.value);
    formData.append('productImage', imageFile);
    formData.append('price', price.value);
    sendProduct(url, formData);




}

async function sendProduct(url, formData) {

    await fetch(url, {
        method: 'POST',
        body: formData
    })
        .then(response => {
            if (response.ok) {
                alert("Товар успешно добавлен")
                document.querySelector('.name-add').value = "";
                document.querySelector('.description-add').value = "";
                document.querySelector('.category-add').value = "";
                document.querySelector('.price-add').value = "";
                document.getElementById("update-image-add").value = '';
                document.getElementById("preview-image-add").src = "";
            } else {
                let data = response.json();
                data.then(res => {
                    if (res.name !== undefined) {
                        alert(res.name.message);
                    }
                    if (res.category !== undefined) {
                        alert(res.category.message);
                    }
                    if (res.description !== undefined) {
                        alert(res.description.message);
                    }
                    if (res.productImage !== undefined) {
                        alert(res.productImage.message);
                    }
                    if (res.price !== undefined) {
                        alert(res.price.message);
                    }

                })
                console.error('Ошибка при выполнении запроса:', response.status);
            }
        })
        .catch(error => {
            console.error('Ошибка при выполнении запроса:', error.message);
        });
}


const closeBtnAdd = document.getElementsByClassName('close-add')[0];
closeBtnAdd.addEventListener('click', function () {
    modalAdd.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector(".shop").style.display = "flex";
    //очищаем
    const name = document.querySelector('.name-add');
    const category = document.querySelector('.category-add');
    const description = document.querySelector('.description-add');
    const price = document.querySelector('.price-add');
    const image = document.getElementById('preview-image-add');
    const updateimage = document.querySelector('.file-image-add');
    name.value = "";
    category.value = "";
    description.innerText = "";
    price.value = 0;
    image.src = "";
    updateimage.value = '';
    location.reload();
});

//Добавление товара отображение картинки при выборе в модальном окне-+
const previewInputAdd = document.getElementById('update-image-add');
previewInputAdd.addEventListener('change', function () {
    readImageAdd(this);
});
function readImageAdd(input) {
    if (input.files && input.files[0]) {
        let reader = new FileReader();
        reader.onload = function (e) {
            let previewImageAdd = document.getElementById('preview-image-add');
            previewImageAdd.src = e.target.result;
        };
        reader.readAsDataURL(input.files[0]);
    } else {
        let previewImage = document.getElementById('preview-image-add');
        previewImage.src = "";
        input.files = "";
    }
}




///выход
const exitBtn = document.querySelector('.header-nav-icons-exit');
exitBtn.addEventListener('click', function () {
    localStorage.removeItem("auth");

});
