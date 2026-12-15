// import Product from './models/product.js';
import './styles/index.scss'
import { escapeHtml } from './utils/escapeHtml.js'

document.addEventListener("DOMContentLoaded", () => {
    getProductsMain();
})
async function getProductsMain() {
    let response = await fetch('http://localhost:5555/api/products');
    if (response.ok) { // если HTTP-статус в диапазоне 200-299
        // получаем тело ответа 
        let data = await response.json();
        // console.log(data);
        data.forEach(element => {
            getProductsDivs(element._id, element.name, element.category, element.price, element.productImage, '.main-goods')
        });
    } else {
        alert("Ошибка HTTP: " + response.status);
    }
}

function getProductsDivs(id, name, category, price, productImage, parentSelector) {
    const basketImage = require('./images/basket.png');
    const likeImage = require('./images/like.png');
    // const productImg = require(`./images/${productImage}`).default;
    const element = document.createElement("div");
    element.className = "cards"
    element.attributes.data = `${category}`;
    element.id = `${id}`;
    element.innerHTML = `
        <div class="cards-top" >
            <img class="cards-img" src="${escapeHtml(productImage)}"
                alt="" />
        </div>
        <div class="cards-bottom">
            <h2 class="cards-h2">${escapeHtml(name)}</h2>
            <div class="cards-block">
            <div class="cards-price">${escapeHtml(price)}</div> <span>₸</span>
            </div>           
            <div class="cards-baskets">
                <div class="cards-basket">
                    <p class="cards-basket-text">В корзину</p>
                    <img class="cards-basket-img" src="${basketImage}" alt="">
                </div>
                <img src="${likeImage}" alt="" class="cards-baskets-like">
            </div>
        </div>`;
    document.querySelector(parentSelector).append(element);

    // Добавляем обработчик события клика на кнопке редактирования
    element.querySelector(".cards-h2").addEventListener("click", handleItemEdit);
    element.querySelector(".cards-top").addEventListener("click", handleItemEdit);
    element.querySelector(".cards-price").addEventListener("click", handleItemEdit);
    element.querySelector(".cards-basket").addEventListener("click", handleItemBasket);
    element.querySelector(".cards-baskets-like").addEventListener("click", handleItemLike);
}

function handleItemBasket(e) {
    const basketImage = require('./images/basket.png');
    const basketImageFuul = require('./images/basket-fuul.png');

    // Find the basket image element reliably regardless of where the user clicked
    let basketElement = e.currentTarget; // Get the element that the event listener is attached to
    let itemFavotiteImg = basketElement.querySelector('.cards-basket-img');
    
    console.log(itemFavotiteImg);
    if (itemFavotiteImg.src.match(`${basketImage}`)) {
        itemFavotiteImg.src = `${basketImageFuul}`
        itemFavotiteImg.classList.toggle('basket');
    } else {
        itemFavotiteImg.src = `${basketImage}`
        itemFavotiteImg.classList.toggle('basket');
    }
}

function handleItemLike(e) {
    console.log(e.currentTarget);

    const likeImage = require('./images/like.png');
    const likeImageFuul = require('./images/like-fuul.png');

    // Use currentTarget to ensure we get the element the event listener is attached to
    let itemFavotiteImg = e.currentTarget;
    
    if (itemFavotiteImg.src.match(`${likeImage}`)) {
        itemFavotiteImg.src = `${likeImageFuul}`
        itemFavotiteImg.classList.toggle('favorite');
    } else {
        itemFavotiteImg.src = `${likeImage}`
        itemFavotiteImg.classList.toggle('favorite');
    }
}

let categoryList = document.getElementById("categoryList")
categoryList.addEventListener("change", handleSelectCategory)
function handleSelectCategory() {
    let goods = document.querySelector(".main-goods");
    let goodsData = goods.children;
    for (let i = 0; i < goodsData.length; i++) {
        goodsData[i].style.display = 'flex'
    }

    for (let i = 0; i < goodsData.length; i++) {
        if (goodsData[i].attributes.data == document.getElementById("categoryList").value) {
            goodsData[i].style.display = 'flex'
        }
        else if (document.getElementById("categoryList").value == "Все") {
            goodsData[i].style.display = 'flex'
        }
        else {
            goodsData[i].style.display = 'none'
        }
    }
}
let priceList = document.getElementById("priceList")
priceList.addEventListener("change", handleSelectPrice)
function handleSelectPrice() {

    if ("up" == document.getElementById("priceList").value) {
        sortByPriceUp();
    } else if ("down" == document.getElementById("priceList").value) {
        sortByPriceDown();
    } else {
        location.reload();
    }
}

function sortByPriceUp() {
    const cardsContainer = document.querySelector(".main-goods");
    const cards = Array.from(cardsContainer.querySelectorAll(".cards"));

    cards.sort((a, b) => {
        const priceA = Number(a.querySelector(".cards-price").textContent);
        const priceB = Number(b.querySelector(".cards-price").textContent);
        return priceA - priceB;
    });

    cards.forEach((card) => {
        cardsContainer.appendChild(card); // Перемещаем отсортированный элемент в конец контейнера
    });
}
function sortByPriceDown() {
    const cardsContainer = document.querySelector(".main-goods");
    const cards = Array.from(cardsContainer.querySelectorAll(".cards"));

    cards.sort((a, b) => {
        const priceA = Number(a.querySelector(".cards-price").textContent);
        const priceB = Number(b.querySelector(".cards-price").textContent);
        return priceB - priceA; // Изменили порядок сравнения для сортировки по убыванию
    });

    cards.forEach((card) => {
        cardsContainer.appendChild(card); // Перемещаем отсортированный элемент в конец контейнера
    });
}



////Модальное окно
const modal = document.getElementById('myModalMain');
const closeBtn = document.querySelector('.close');
closeBtn.addEventListener('click', function () {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector(".shop").style.display = "flex";
    //очищаем
    const name = document.querySelector('.name');
    // const category = document.querySelector('.category');
    const description = document.querySelector('.description');
    const price = document.querySelector('.price-modal');
    const image = document.getElementById('preview-image');
    // const updateimage = document.querySelector('.file-image');
    name.id = ""
    name.value = "";
    // category.value = "";
    description.innerText = "";
    price.value = 0;
    image.src = "";
    // updateimage.value = '';

});

// Обработчик для закрытия модального окна при клике за его пределами
window.addEventListener('click', function (event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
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
async function getProduct(e) {
    let response = await fetch('http://localhost:5555/api/products/' + String(e.target.closest('.cards').id));
    if (response.ok) { // если HTTP-статус в диапазоне 200-299
        // получаем тело ответа 
        let data = await response.json();
console.log(data)
        const name = document.querySelector('.name');
        const price = document.querySelector('.price-modal');
        const description = document.querySelector('.description');
        const image = document.getElementById('preview-image');
        // console.log(data);
        data.forEach(element => {

            name.value = element.name;
            description.innerText = element.description;
            price.innerText = element.price + " ₸";
            // console.log(element.productImage);
            image.src = element.productImage;
        });
    } else {
        alert("Ошибка HTTP: " + response.status);
    }
}



////Поиск
const searchBtn = document.querySelector('.container-category-search-btn');
searchBtn.addEventListener('click', searchProducts)
function searchProducts() {
    const allProducts = Array.from(document.querySelectorAll(".main-goods .cards"));
    const searchInput = document.getElementById("searchInput");
    const searchString = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter((product) => {
        const productName = product.querySelector(".cards-h2").textContent.toLowerCase();
        return productName.includes(searchString);
    });

    const cardsContainer = document.querySelector(".main-goods");
    // let goods = document.querySelector(".main-goods");
    let goodsData = cardsContainer.children;
    for (let i = 0; i < goodsData.length; i++) {
        goodsData[i].style.display = "none"
    }

    // Вставляем отфильтрованные товары
    filteredProducts.forEach((product) => {
        product.style.display = "flex";
    });

}

const searchClean = document.querySelector('.container-category-search-clean');
searchClean.addEventListener('click', resetSearch)
function resetSearch() {

    const allProducts = Array.from(document.querySelectorAll(".main-goods .cards"));
    allProducts.forEach((product) => {
        product.style.display = "flex";
    });
    const cardsContainer = document.querySelector(".main-goods");
    let goodsData = cardsContainer.children;
    for (let i = 0; i < goodsData.length; i++) {
        console.log(goodsData[i]);
        goodsData[i].style.display = "none"
    }

    // Вставляем все товары из исходного списка
    allProducts.forEach((product) => {
        product.style.display = "flex";
    });

    // Очищаем поле ввода поиска
    document.getElementById("searchInput").value = "";
}



////Модальное окно BASKET Favourite
const modalBasket = document.getElementById('myModalBasket');
const modalFavourite = document.getElementById('myModalFavourite');
const modalSuccess = document.querySelector('.modal-success');
const modalCallMe = document.querySelector('.modal-call-me');
// Обработчик для закрытия модального окна при клике за его пределами
window.addEventListener('click', function (event) {
    if (event.target === modalBasket) {
        modalBasket.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else if (event.target === modalFavourite) {
        modalFavourite.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else if (event.target === modalSuccess) {
        modalSuccess.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else if (event.target === modalCallMe) {
        modalCallMe.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});



///////////Favoirite
const iconFavourite = document.querySelector('.header-nav-icons-like');
iconFavourite.addEventListener('click', openModalFavourite)
function openModalFavourite() {
    modalFavourite.style.display = 'block';
    document.body.style.overflow = 'hidden';
    const cardsContainer = document.querySelector(".main-goods");
    // let goods = document.querySelector(".main-goods");
    let goodsData = cardsContainer.children;
    let counter = 1;
    for (let i = 0; i < goodsData.length; i++) {
        if (goodsData[i].querySelector('.favorite') !== null) {
            createFavouriteDivs(goodsData[i].id, counter, goodsData[i].querySelector('.cards-h2').innerText, goodsData[i].querySelector('.cards-price').innerText, '.favourite-containers')
            counter = counter + 1;
        }
    }
    getallElementFavourite()
}



function createFavouriteDivs(id, counter, name, price, parentSelector) {
    const deleteImages = require('./images/delete.png');
    const element = document.createElement("div");
    element.className = "favourite-container"
    element.id = id;
    element.innerHTML = `
        <div class="favourite-container-number">${counter}</div>
        <div class="favourite-container-prod">
         <div class="favourite-container-name">${escapeHtml(name)}</div>
            <div class="favourite-container-name">${escapeHtml(price)} ₸</div>
        </div>
        <img src="${deleteImages}" alt="" class="favourite-container-delete">`;

    document.querySelector(parentSelector).append(element);

    // Добавляем обработчик события клика на кнопке редактирования
    element.querySelector(".favourite-container-delete").addEventListener("click", handleFavoritesDelete);
}


function handleFavoritesDelete(e) {
    const likeImage = require('./images/like.png');
    const cardsContainer = document.querySelector(".main-goods");
    
    // Get the favorite container element directly using currentTarget
    let favoriteContainer = e.currentTarget.parentNode;
    let favoriteId = favoriteContainer.id;
    
    let goodsData = cardsContainer.children;
    for (let i = 0; i < goodsData.length; i++) {
        if (goodsData[i].id == favoriteId) {
            goodsData[i].querySelector('.cards-baskets-like').classList.remove('favorite')
            goodsData[i].querySelector('.cards-baskets-like').src = `${likeImage}`;
        }
    }

    // Remove the favorite container element
    favoriteContainer.remove();
    
    getallElementFavourite()
}

function deleteAllFavorite() {
    const favouriteContainer = document.querySelector(".favourite-containers");
    while (favouriteContainer.firstChild) {
        favouriteContainer.firstChild.remove();
    }
}


//проверить все  на пустоту
function getallElementFavourite() {
    const favoriteAll = document.querySelector(".favourite-containers");
    if (favoriteAll.childElementCount == 0) {
        document.querySelector(".empty-picture").style.display = 'block';
    }
    else {
        document.querySelector(".empty-picture").style.display = 'none';
    }
}


////////////Корзина
const iconBasket = document.querySelector('.header-nav-icons-basket');
iconBasket.addEventListener('click', openModalBasket)
function openModalBasket() {
    modalBasket.style.display = 'block';
    document.body.style.overflow = 'hidden';
    const cardsContainer = document.querySelector(".main-goods");
    // let goods = document.querySelector(".main-goods");
    let goodsData = cardsContainer.children;
    let counter = 1;
    for (let i = 0; i < goodsData.length; i++) {
        if (goodsData[i].querySelector('.basket') !== null) {
            createBasketDivs(goodsData[i].id, counter, goodsData[i].querySelector('.cards-h2').innerText, goodsData[i].querySelector('.cards-price').innerText, '.basket-containers')
            counter = counter + 1;
        }
    }
    getallElementBasket()
}


function deleteAllBaskets() {
    const basketContainer = document.querySelector(".basket-containers");
    while (basketContainer.firstChild) {
        basketContainer.firstChild.remove();
    }
}

function createBasketDivs(id, counter, name, price, parentSelector) {
    const deleteImages = require('./images/delete.png');
    const element = document.createElement("div");
    element.className = "basket-container"
    element.id = id;
    element.innerHTML = `
        <div class="basket-container-number">${counter}</div>
        <div class="basket-container-prod">
            <div class="basket-container-name">${escapeHtml(name)}</div>
            <div class="basket-container-price">${escapeHtml(price)} ₸</div>
        </div>
        <img src="${deleteImages}" alt="" class="basket-container-delete">`;
    document.querySelector(parentSelector).append(element);

    // Добавляем обработчик события клика на кнопке редактирования
    element.querySelector(".basket-container-delete").addEventListener("click", handleBasketsDelete);
}


function handleBasketsDelete(e) {
    const basketImage = require('./images/basket.png');
    const cardsContainer = document.querySelector(".main-goods");
    
    // Get the basket container element directly using currentTarget
    let basketContainer = e.currentTarget.parentNode;
    let basketId = basketContainer.id;
    
    let goodsData = cardsContainer.children;
    for (let i = 0; i < goodsData.length; i++) {
        if (goodsData[i].id == basketId) {
            goodsData[i].querySelector('.cards-basket-img').classList.remove('basket')
            goodsData[i].querySelector('.cards-basket-img').src = `${basketImage}`;
        }
    }

    // Remove the basket container element
    basketContainer.remove();
    
    getallElementBasket()
}

//проверить все  на пустоту
function getallElementBasket() {
    const BasketAll = document.querySelector(".basket-containers");
    if (BasketAll.childElementCount == 0) {
        document.querySelector(".empty-picture-basket").style.display = 'block';
        document.querySelector(".basket-container-btn").style.display = 'none';
    }
    else {
        document.querySelector(".empty-picture-basket").style.display = 'none';
        document.querySelector(".basket-container-btn").style.display = 'block';
    }
}

let basketFormBtn = document.querySelector(".basket-container-btn");
basketFormBtn.addEventListener("click", () => {
    const allBasketItems = document.querySelector(".basket-containers");
    const cardsContainer = document.querySelector(".main-goods");
    const basketImage = require('./images/basket.png');
    console.log(allBasketItems);
    let goodsData = cardsContainer.children;
    for (let i = 0; i < goodsData.length; i++) {
        let basketsData = allBasketItems.children;
        for (let j = 0; j < basketsData.length; j++) {
            if (basketsData[j].id == goodsData[i].id) {
                goodsData[i].querySelector('.cards-basket-img').classList.remove('basket')
                goodsData[i].querySelector('.cards-basket-img').src = `${basketImage}`;
                basketsData[j].remove();
            }
        }
    }
    document.querySelector(".modal-success").style.display = 'flex';
    getallElementBasket();
})

//Кнопки закрытия
const closeBasketBtn = document.querySelector('.close-basket');
closeBasketBtn.addEventListener('click', function () {
    modalBasket.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector(".shop").style.display = "flex";
    deleteAllBaskets();
});

const closeFavouriteBtn = document.querySelector('.close-favourite');
closeFavouriteBtn.addEventListener('click', function () {
    modalFavourite.style.display = 'none';
    document.body.style.overflow = 'auto';
    document.querySelector(".shop").style.display = "flex";
    deleteAllFavorite();
});


let CallMeBtn = document.querySelector(".call-me");
CallMeBtn.addEventListener("click", () => {
    document.querySelector(".modal-call-me").style.display = 'flex';
    document.body.style.overflow = 'hidden';
})
//обратная связь
let sendMessage = document.querySelector(".modal-call-me-content-btn");
sendMessage.addEventListener("click", () => {
    const sendName = document.querySelector(".modal-call-me-content-name");
    const sendEmail = document.querySelector(".modal-call-me-content-email");
    const sendText = document.querySelector(".modal-call-me-content-text");

    const url = 'http://localhost:5555/api/telegram';
    const sendObj = {
        name: `${sendName.value}`,
        email: `${sendEmail.value}`,
        text: `${sendText.value}`,
    }
    const jsonString = JSON.stringify(sendObj);
    sendMessageTelegramm(url, jsonString)

})

async function sendMessageTelegramm(url, messageTxt) {
    await fetch(url, {
        method: 'POST',
        body: messageTxt,
        headers: {
            'Content-Type': 'application/json',
        },
    })
        .then(response => {
            if (response.ok) {
                console.log(response);
                alert("Сообщение успешно отправлено!")
            } else {
                let data = response.json();
                data.then(res => {
                    if (res.name !== undefined) {
                        alert(res.name.message);
                    }
                    if (res.email !== undefined) {
                        alert(res.email.message);
                    }
                    if (res.text !== undefined) {
                        alert(res.text.message);
                    }
                })
                console.error('Ошибка при выполнении запроса:', response.status);
            }
        })
        .catch(error => {
            console.error('Ошибка при выполнении запроса:', error.message);
        });
}