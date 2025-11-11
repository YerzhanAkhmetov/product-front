/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/styles/index.scss":
/*!*******************************!*\
  !*** ./src/styles/index.scss ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://front/./src/styles/index.scss?");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/index.scss */ \"./src/styles/index.scss\");\n// import Product from './models/product.js';\r\n\r\n\r\ndocument.addEventListener(\"DOMContentLoaded\", () => {\r\n    getProductsMain();\r\n})\r\nasync function getProductsMain() {\r\n    let response = await fetch('http://localhost:5555/api/products');\r\n    if (response.ok) { // если HTTP-статус в диапазоне 200-299\r\n        // получаем тело ответа \r\n        let data = await response.json();\r\n        // console.log(data);\r\n        data.forEach(element => {\r\n            getProductsDivs(element._id, element.name, element.category, element.price, element.productImage, '.main-goods')\r\n        });\r\n    } else {\r\n        alert(\"Ошибка HTTP: \" + response.status);\r\n    }\r\n}\r\n\r\nfunction getProductsDivs(id, name, category, price, productImage, parentSelector) {\r\n    const basketImage = __webpack_require__(/*! ./images/basket.png */ \"./src/images/basket.png\");\r\n    const likeImage = __webpack_require__(/*! ./images/like.png */ \"./src/images/like.png\");\r\n    // const productImg = require(`./images/${productImage}`).default;\r\n    console.log(basketImage);\r\n    const element = document.createElement(\"div\");\r\n    element.className = \"cards\"\r\n    element.attributes.data = `${category}`;\r\n    element.id = `${id}`;\r\n    element.innerHTML = `\r\n        <div class=\"cards-top\" >\r\n            <img class=\"cards-img\" src=\"${productImage}\"\r\n                alt=\"\" />\r\n        </div>\r\n        <div class=\"cards-bottom\">\r\n            <h2 class=\"cards-h2\">${name}</h2>\r\n            <div class=\"cards-block\">\r\n            <div class=\"cards-price\">${price}</div> <span>₸</span>\r\n            </div>           \r\n            <div class=\"cards-baskets\">\r\n                <div class=\"cards-basket\">\r\n                    <p class=\"cards-basket-text\">В корзину</p>\r\n                    <img class=\"cards-basket-img\" src=\"${basketImage}\" alt=\"\">\r\n                </div>\r\n                <img src=\"${likeImage}\" alt=\"\" class=\"cards-baskets-like\">\r\n            </div>\r\n        </div>`;\r\n    document.querySelector(parentSelector).append(element);\r\n\r\n    // Добавляем обработчик события клика на кнопке редактирования\r\n    element.querySelector(\".cards-h2\").addEventListener(\"click\", handleItemEdit);\r\n    element.querySelector(\".cards-top\").addEventListener(\"click\", handleItemEdit);\r\n    element.querySelector(\".cards-price\").addEventListener(\"click\", handleItemEdit);\r\n    element.querySelector(\".cards-basket\").addEventListener(\"click\", handleItemBasket);\r\n    element.querySelector(\".cards-baskets-like\").addEventListener(\"click\", handleItemLike);\r\n}\r\n\r\nfunction handleItemBasket(e) {\r\n\r\n    const basketImage = __webpack_require__(/*! ./images/basket.png */ \"./src/images/basket.png\");\r\n    const basketImageFuul = __webpack_require__(/*! ./images/basket-fuul.png */ \"./src/images/basket-fuul.png\");\r\n\r\n    console.log(e.target.nextSibling.nextSibling);\r\n    let itemFavotiteImg = e.target.nextSibling.nextSibling;\r\n    if (itemFavotiteImg.src.match(`${basketImage}`)) {\r\n        itemFavotiteImg.src = `${basketImageFuul}`\r\n        itemFavotiteImg.classList.toggle('basket');\r\n    } else {\r\n        itemFavotiteImg.src = `${basketImage}`\r\n        itemFavotiteImg.classList.toggle('basket');\r\n    }\r\n}\r\n\r\nfunction handleItemLike(e) {\r\n    console.log(e.target);\r\n\r\n    const likeImage = __webpack_require__(/*! ./images/like.png */ \"./src/images/like.png\");\r\n    const likeImageFuul = __webpack_require__(/*! ./images/like-fuul.png */ \"./src/images/like-fuul.png\");\r\n\r\n\r\n\r\n    let itemFavotiteImg = e.target;\r\n    if (itemFavotiteImg.src.match(`${likeImage}`)) {\r\n        itemFavotiteImg.src = `${likeImageFuul}`\r\n        itemFavotiteImg.classList.toggle('favorite');\r\n    } else {\r\n        itemFavotiteImg.src = `${likeImage}`\r\n        itemFavotiteImg.classList.toggle('favorite');\r\n    }\r\n}\r\n\r\nlet categoryList = document.getElementById(\"categoryList\")\r\ncategoryList.addEventListener(\"change\", handleSelectCategory)\r\nfunction handleSelectCategory() {\r\n    let goods = document.querySelector(\".main-goods\");\r\n    let goodsData = goods.children;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        goodsData[i].style.display = 'flex'\r\n    }\r\n\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        if (goodsData[i].attributes.data == document.getElementById(\"categoryList\").value) {\r\n            goodsData[i].style.display = 'flex'\r\n        }\r\n        else if (document.getElementById(\"categoryList\").value == \"Все\") {\r\n            goodsData[i].style.display = 'flex'\r\n        }\r\n        else {\r\n            goodsData[i].style.display = 'none'\r\n        }\r\n    }\r\n}\r\nlet priceList = document.getElementById(\"priceList\")\r\npriceList.addEventListener(\"change\", handleSelectPrice)\r\nfunction handleSelectPrice() {\r\n\r\n    if (\"up\" == document.getElementById(\"priceList\").value) {\r\n        sortByPriceUp();\r\n    } else if (\"down\" == document.getElementById(\"priceList\").value) {\r\n        sortByPriceDown();\r\n    } else {\r\n        location.reload();\r\n    }\r\n}\r\n\r\nfunction sortByPriceUp() {\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    const cards = Array.from(cardsContainer.querySelectorAll(\".cards\"));\r\n\r\n    cards.sort((a, b) => {\r\n        const priceA = Number(a.querySelector(\".cards-price\").textContent);\r\n        const priceB = Number(b.querySelector(\".cards-price\").textContent);\r\n        return priceA - priceB;\r\n    });\r\n\r\n    cards.forEach((card) => {\r\n        cardsContainer.appendChild(card); // Перемещаем отсортированный элемент в конец контейнера\r\n    });\r\n}\r\nfunction sortByPriceDown() {\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    const cards = Array.from(cardsContainer.querySelectorAll(\".cards\"));\r\n\r\n    cards.sort((a, b) => {\r\n        const priceA = Number(a.querySelector(\".cards-price\").textContent);\r\n        const priceB = Number(b.querySelector(\".cards-price\").textContent);\r\n        return priceB - priceA; // Изменили порядок сравнения для сортировки по убыванию\r\n    });\r\n\r\n    cards.forEach((card) => {\r\n        cardsContainer.appendChild(card); // Перемещаем отсортированный элемент в конец контейнера\r\n    });\r\n}\r\n\r\n\r\n\r\n////Модальное окно\r\nconst modal = document.getElementById('myModalMain');\r\nconst closeBtn = document.querySelector('.close');\r\ncloseBtn.addEventListener('click', function () {\r\n    modal.style.display = 'none';\r\n    document.body.style.overflow = 'auto';\r\n    document.querySelector(\".shop\").style.display = \"flex\";\r\n    //очищаем\r\n    const name = document.querySelector('.name');\r\n    console.log(name)\r\n    const category = document.querySelector('.category');\r\n    const description = document.querySelector('.description');\r\n    const price = document.querySelector('.price');\r\n    const image = document.getElementById('preview-image');\r\n    const updateimage = document.querySelector('.file-image');\r\n    name.id = \"\"\r\n    name.value = \"\";\r\n    category.value = \"\";\r\n    description.innerText = \"\";\r\n    price.value = 0;\r\n    image.src = \"\";\r\n    updateimage.value = '';\r\n\r\n});\r\n\r\n// Обработчик для закрытия модального окна при клике за его пределами\r\nwindow.addEventListener('click', function (event) {\r\n    if (event.target === modal) {\r\n        modal.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    }\r\n});\r\n\r\n\r\n\r\nfunction handleItemEdit(e) {\r\n    openModal(e)\r\n}\r\nfunction openModal(e) {\r\n    modal.style.display = 'block';\r\n    document.body.style.overflow = 'hidden';\r\n    getProduct(e);\r\n}\r\n\r\n//Получение товарапо id\r\nasync function getProduct(e) {\r\n    let response = await fetch('http://localhost:5555/api/products/' + String(e.target.closest('.cards').id));\r\n    if (response.ok) { // если HTTP-статус в диапазоне 200-299\r\n        // получаем тело ответа \r\n        let data = await response.json();\r\n\r\n        const name = document.querySelector('.modal-content-name');\r\n        const price = document.querySelector('.price-modal');\r\n        const description = document.querySelector('.description');\r\n        const image = document.getElementById('preview-image');\r\n        // console.log(data);\r\n        data.forEach(element => {\r\n\r\n            name.innerText = element.name;\r\n            description.innerText = element.description;\r\n            price.innerText = element.price + \" ₸\";\r\n            // console.log(element.productImage);\r\n            image.src = element.productImage;\r\n        });\r\n    } else {\r\n        alert(\"Ошибка HTTP: \" + response.status);\r\n    }\r\n}\r\n\r\n\r\n\r\n////Поиск\r\nconst searchBtn = document.querySelector('.container-category-search-btn');\r\nsearchBtn.addEventListener('click', searchProducts)\r\nfunction searchProducts() {\r\n    const allProducts = Array.from(document.querySelectorAll(\".main-goods .cards\"));\r\n    const searchInput = document.getElementById(\"searchInput\");\r\n    const searchString = searchInput.value.toLowerCase();\r\n\r\n    const filteredProducts = allProducts.filter((product) => {\r\n        const productName = product.querySelector(\".cards-h2\").textContent.toLowerCase();\r\n        return productName.includes(searchString);\r\n    });\r\n\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    // let goods = document.querySelector(\".main-goods\");\r\n    let goodsData = cardsContainer.children;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        goodsData[i].style.display = \"none\"\r\n    }\r\n\r\n    // Вставляем отфильтрованные товары\r\n    filteredProducts.forEach((product) => {\r\n        product.style.display = \"flex\";\r\n    });\r\n\r\n}\r\n\r\nconst searchClean = document.querySelector('.container-category-search-clean');\r\nsearchClean.addEventListener('click', resetSearch)\r\nfunction resetSearch() {\r\n\r\n    const allProducts = Array.from(document.querySelectorAll(\".main-goods .cards\"));\r\n    allProducts.forEach((product) => {\r\n        product.style.display = \"flex\";\r\n    });\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    let goodsData = cardsContainer.children;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        console.log(goodsData[i]);\r\n        goodsData[i].style.display = \"none\"\r\n    }\r\n\r\n    // Вставляем все товары из исходного списка\r\n    allProducts.forEach((product) => {\r\n        product.style.display = \"flex\";\r\n    });\r\n\r\n    // Очищаем поле ввода поиска\r\n    document.getElementById(\"searchInput\").value = \"\";\r\n}\r\n\r\n\r\n\r\n////Модальное окно BASKET Favourite\r\nconst modalBasket = document.getElementById('myModalBasket');\r\nconst modalFavourite = document.getElementById('myModalFavourite');\r\nconst modalSuccess = document.querySelector('.modal-success');\r\nconst modalCallMe = document.querySelector('.modal-call-me');\r\n// Обработчик для закрытия модального окна при клике за его пределами\r\nwindow.addEventListener('click', function (event) {\r\n    if (event.target === modalBasket) {\r\n        modalBasket.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    } else if (event.target === modalFavourite) {\r\n        modalFavourite.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    } else if (event.target === modalSuccess) {\r\n        modalSuccess.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    } else if (event.target === modalCallMe) {\r\n        modalCallMe.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n    }\r\n});\r\n\r\n\r\n\r\n///////////Favoirite\r\nconst iconFavourite = document.querySelector('.header-nav-icons-like');\r\niconFavourite.addEventListener('click', openModalFavourite)\r\nfunction openModalFavourite() {\r\n    modalFavourite.style.display = 'block';\r\n    document.body.style.overflow = 'hidden';\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    // let goods = document.querySelector(\".main-goods\");\r\n    let goodsData = cardsContainer.children;\r\n    let counter = 1;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        if (goodsData[i].querySelector('.favorite') !== null) {\r\n            createFavouriteDivs(goodsData[i].id, counter, goodsData[i].querySelector('.cards-h2').innerText, goodsData[i].querySelector('.cards-price').innerText, '.favourite-containers')\r\n            counter = counter + 1;\r\n        }\r\n    }\r\n    getallElementFavourite()\r\n}\r\n\r\n\r\n\r\nfunction createFavouriteDivs(id, counter, name, price, parentSelector) {\r\n    const deleteImages = __webpack_require__(/*! ./images/delete.png */ \"./src/images/delete.png\");\r\n    const element = document.createElement(\"div\");\r\n    element.className = \"favourite-container\"\r\n    element.id = id;\r\n    element.innerHTML = `\r\n        <div class=\"favourite-container-number\">${counter}</div>\r\n        <div class=\"favourite-container-prod\">\r\n         <div class=\"favourite-container-name\">${name}</div>\r\n            <div class=\"favourite-container-name\">${price} ₸</div>\r\n        </div>\r\n        <img src=\"${deleteImages}\" alt=\"\" class=\"favourite-container-delete\">`;\r\n\r\n    document.querySelector(parentSelector).append(element);\r\n\r\n    // Добавляем обработчик события клика на кнопке редактирования\r\n    element.querySelector(\".favourite-container-delete\").addEventListener(\"click\", handleFavoritesDelete);\r\n}\r\n\r\n\r\nfunction handleFavoritesDelete(e) {\r\n    const likeImage = __webpack_require__(/*! ./images/like.png */ \"./src/images/like.png\");\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    let goodsData = cardsContainer.children;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        if (goodsData[i].id == e.target.parentNode.id) {\r\n            goodsData[i].querySelector('.cards-baskets-like').classList.remove('favorite')\r\n            goodsData[i].querySelector('.cards-baskets-like').src = `${likeImage}`;\r\n        }\r\n    }\r\n\r\n    // Удаление элемента из его родительского элемента\r\n    if (e.target.parentNode) {\r\n        e.target.parentNode.remove();\r\n    }\r\n    getallElementFavourite()\r\n}\r\n\r\nfunction deleteAllFavorite() {\r\n    const favouriteContainer = document.querySelector(\".favourite-containers\");\r\n    while (favouriteContainer.firstChild) {\r\n        favouriteContainer.firstChild.remove();\r\n    }\r\n}\r\n\r\n\r\n//проверить все  на пустоту\r\nfunction getallElementFavourite() {\r\n    const favoriteAll = document.querySelector(\".favourite-containers\");\r\n    if (favoriteAll.childElementCount == 0) {\r\n        document.querySelector(\".empty-picture\").style.display = 'block';\r\n    }\r\n    else {\r\n        document.querySelector(\".empty-picture\").style.display = 'none';\r\n    }\r\n}\r\n\r\n\r\n////////////Корзина\r\nconst iconBasket = document.querySelector('.header-nav-icons-basket');\r\niconBasket.addEventListener('click', openModalBasket)\r\nfunction openModalBasket() {\r\n    modalBasket.style.display = 'block';\r\n    document.body.style.overflow = 'hidden';\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    // let goods = document.querySelector(\".main-goods\");\r\n    let goodsData = cardsContainer.children;\r\n    let counter = 1;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        if (goodsData[i].querySelector('.basket') !== null) {\r\n            createBasketDivs(goodsData[i].id, counter, goodsData[i].querySelector('.cards-h2').innerText, goodsData[i].querySelector('.cards-price').innerText, '.basket-containers')\r\n            counter = counter + 1;\r\n        }\r\n    }\r\n    getallElementBasket()\r\n}\r\n\r\n\r\nfunction deleteAllBaskets() {\r\n    const basketContainer = document.querySelector(\".basket-containers\");\r\n    while (basketContainer.firstChild) {\r\n        basketContainer.firstChild.remove();\r\n    }\r\n}\r\n\r\nfunction createBasketDivs(id, counter, name, price, parentSelector) {\r\n    const deleteImages = __webpack_require__(/*! ./images/delete.png */ \"./src/images/delete.png\");\r\n    const element = document.createElement(\"div\");\r\n    element.className = \"basket-container\"\r\n    element.id = id;\r\n    element.innerHTML = `\r\n        <div class=\"basket-container-number\">${counter}</div>\r\n        <div class=\"basket-container-prod\">\r\n            <div class=\"basket-container-name\">${name}</div>\r\n            <div class=\"basket-container-price\">${price} ₸</div>\r\n        </div>\r\n        <img src=\"${deleteImages}\" alt=\"\" class=\"basket-container-delete\">`;\r\n    document.querySelector(parentSelector).append(element);\r\n\r\n    // Добавляем обработчик события клика на кнопке редактирования\r\n    element.querySelector(\".basket-container-delete\").addEventListener(\"click\", handleBasketsDelete);\r\n}\r\n\r\n\r\nfunction handleBasketsDelete(e) {\r\n    const basketImage = __webpack_require__(/*! ./images/basket.png */ \"./src/images/basket.png\");\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    let goodsData = cardsContainer.children;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        if (goodsData[i].id == e.target.parentNode.id) {\r\n            goodsData[i].querySelector('.cards-basket-img').classList.remove('basket')\r\n            goodsData[i].querySelector('.cards-basket-img').src = `${basketImage}`;\r\n        }\r\n    }\r\n\r\n    // Удаление элемента из его родительского элемента\r\n    if (e.target.parentNode) {\r\n        e.target.parentNode.remove();\r\n    }\r\n    getallElementBasket()\r\n}\r\n\r\n//проверить все  на пустоту\r\nfunction getallElementBasket() {\r\n    const BasketAll = document.querySelector(\".basket-containers\");\r\n    if (BasketAll.childElementCount == 0) {\r\n        document.querySelector(\".empty-picture-basket\").style.display = 'block';\r\n        document.querySelector(\".basket-container-btn\").style.display = 'none';\r\n    }\r\n    else {\r\n        document.querySelector(\".empty-picture-basket\").style.display = 'none';\r\n        document.querySelector(\".basket-container-btn\").style.display = 'block';\r\n    }\r\n}\r\n\r\nlet basketFormBtn = document.querySelector(\".basket-container-btn\");\r\nbasketFormBtn.addEventListener(\"click\", () => {\r\n    const allBasketItems = document.querySelector(\".basket-containers\");\r\n    const cardsContainer = document.querySelector(\".main-goods\");\r\n    const basketImage = __webpack_require__(/*! ./images/basket.png */ \"./src/images/basket.png\");\r\n    console.log(allBasketItems);\r\n    let goodsData = cardsContainer.children;\r\n    for (let i = 0; i < goodsData.length; i++) {\r\n        let basketsData = allBasketItems.children;\r\n        for (let j = 0; j < basketsData.length; j++) {\r\n            if (basketsData[j].id == goodsData[i].id) {\r\n                goodsData[i].querySelector('.cards-basket-img').classList.remove('basket')\r\n                goodsData[i].querySelector('.cards-basket-img').src = `${basketImage}`;\r\n                basketsData[j].remove();\r\n            }\r\n        }\r\n    }\r\n    document.querySelector(\".modal-success\").style.display = 'flex';\r\n    getallElementBasket();\r\n})\r\n\r\n//Кнопки закрытия\r\nconst closeBasketBtn = document.querySelector('.close-basket');\r\ncloseBasketBtn.addEventListener('click', function () {\r\n    modalBasket.style.display = 'none';\r\n    document.body.style.overflow = 'auto';\r\n    document.querySelector(\".shop\").style.display = \"flex\";\r\n    deleteAllBaskets();\r\n});\r\n\r\nconst closeFavouriteBtn = document.querySelector('.close-favourite');\r\ncloseFavouriteBtn.addEventListener('click', function () {\r\n    modalFavourite.style.display = 'none';\r\n    document.body.style.overflow = 'auto';\r\n    document.querySelector(\".shop\").style.display = \"flex\";\r\n    deleteAllFavorite();\r\n});\r\n\r\n\r\nlet CallMeBtn = document.querySelector(\".call-me\");\r\nCallMeBtn.addEventListener(\"click\", () => {\r\n    document.querySelector(\".modal-call-me\").style.display = 'flex';\r\n    document.body.style.overflow = 'hidden';\r\n})\r\n//обратная связь\r\nlet sendMessage = document.querySelector(\".modal-call-me-content-btn\");\r\nsendMessage.addEventListener(\"click\", () => {\r\n    const sendName = document.querySelector(\".modal-call-me-content-name\");\r\n    const sendEmail = document.querySelector(\".modal-call-me-content-email\");\r\n    const sendText = document.querySelector(\".modal-call-me-content-text\");\r\n\r\n    const url = 'http://localhost:5555/api/telegram';\r\n    const sendObj = {\r\n        name: `${sendName.value}`,\r\n        email: `${sendEmail.value}`,\r\n        text: `${sendText.value}`,\r\n    }\r\n    const jsonString = JSON.stringify(sendObj);\r\n    sendMessageTelegramm(url, jsonString)\r\n\r\n})\r\n\r\nasync function sendMessageTelegramm(url, messageTxt) {\r\n    await fetch(url, {\r\n        method: 'POST',\r\n        body: messageTxt,\r\n        headers: {\r\n            'Content-Type': 'application/json',\r\n        },\r\n    })\r\n        .then(response => {\r\n            if (response.ok) {\r\n                console.log(response);\r\n                alert(\"Сообщение успешно отправлено!\")\r\n            } else {\r\n                let data = response.json();\r\n                data.then(res => {\r\n                    if (res.name !== undefined) {\r\n                        alert(res.name.message);\r\n                    }\r\n                    if (res.email !== undefined) {\r\n                        alert(res.email.message);\r\n                    }\r\n                    if (res.text !== undefined) {\r\n                        alert(res.text.message);\r\n                    }\r\n                })\r\n                console.error('Ошибка при выполнении запроса:', response.status);\r\n            }\r\n        })\r\n        .catch(error => {\r\n            console.error('Ошибка при выполнении запроса:', error.message);\r\n        });\r\n}\n\n//# sourceURL=webpack://front/./src/index.js?");

/***/ }),

/***/ "./src/images/basket-fuul.png":
/*!************************************!*\
  !*** ./src/images/basket-fuul.png ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/9420cf3b3821b54f593d.png\";\n\n//# sourceURL=webpack://front/./src/images/basket-fuul.png?");

/***/ }),

/***/ "./src/images/basket.png":
/*!*******************************!*\
  !*** ./src/images/basket.png ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/b191ad73f7bbecb3a259.png\";\n\n//# sourceURL=webpack://front/./src/images/basket.png?");

/***/ }),

/***/ "./src/images/delete.png":
/*!*******************************!*\
  !*** ./src/images/delete.png ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/e730ebaffef25a613aba.png\";\n\n//# sourceURL=webpack://front/./src/images/delete.png?");

/***/ }),

/***/ "./src/images/like-fuul.png":
/*!**********************************!*\
  !*** ./src/images/like-fuul.png ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/643213ff435ce8ffc966.png\";\n\n//# sourceURL=webpack://front/./src/images/like-fuul.png?");

/***/ }),

/***/ "./src/images/like.png":
/*!*****************************!*\
  !*** ./src/images/like.png ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/8a112723d6e2fc88b4a3.png\";\n\n//# sourceURL=webpack://front/./src/images/like.png?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript)
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && !scriptUrl) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;