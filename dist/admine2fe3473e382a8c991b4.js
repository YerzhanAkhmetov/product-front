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

/***/ "./src/admin.js":
/*!**********************!*\
  !*** ./src/admin.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/index.scss */ \"./src/styles/index.scss\");\n\r\ndocument.addEventListener(\"DOMContentLoaded\", () => {\r\n    getProducts();\r\n    let objAuth = JSON.parse(localStorage.getItem(\"auth\"));\r\n    document.querySelector(\".header-nav-icons-admin\").innerText = objAuth.name;\r\n})\r\n\r\n\r\n\r\n//функ сохранения в локалсторедж\r\nfunction saveLocalstorage(data) {\r\n    let arrayData = JSON.parse(localStorage.getItem(\"allEntries\"));\r\n    if (arrayData == null) arrayData = [];\r\n    arrayData.push(data);\r\n    localStorage.setItem(\"allEntries\", JSON.stringify(arrayData));\r\n}\r\n\r\n\r\n\r\n\r\n//Получение всех товаров\r\nasync function getProducts() {\r\n    let response = await fetch('http://localhost:5555/api/products');\r\n    if (response.ok) { // если HTTP-статус в диапазоне 200-299\r\n        // получаем тело ответа \r\n        let data = await response.json();\r\n        // console.log(data);\r\n        let counter = 1;\r\n        data.forEach(element => {\r\n            createProductDiv(counter, element._id, element.name, element.price, element.description, element.category, element.productImage, '.section-products')\r\n            counter++;\r\n        });\r\n    } else {\r\n        alert(\"Ошибка HTTP: \" + response.status);\r\n    }\r\n}\r\n\r\nfunction createProductDiv(counter, id, name, price, description, category, productImage, parentSelector) {\r\n    const editImage = __webpack_require__(/*! ./images/edit.png */ \"./src/images/edit.png\");\r\n    const deleteImages = __webpack_require__(/*! ./images/delete.png */ \"./src/images/delete.png\");\r\n    const element = document.createElement(\"div\");\r\n    element.className = \"section-product\";\r\n    element.id = `${id}`;\r\n    element.innerHTML = `\r\n        <div class=\"section-product-id\">${counter}</div>\r\n        <div class=\"section-product-name\">${name}</div>\r\n        <div class=\"section-product-detail\">\r\n            <div class=\"section-product-category\">${category}</div>\r\n            <div class=\"section-product-price\">${price}</div>\r\n            <div class=\"section-product-btns\">\r\n                <img src=${editImage} alt=\"\" class=\"section-product-btns-edit\">\r\n                <img src=${deleteImages} alt=\"\" class=\"section-product-btns-delete\">\r\n            </div>\r\n        </div>\r\n  `;\r\n    document.querySelector(parentSelector).append(element);\r\n    element.querySelector(\".section-product-btns-edit\").addEventListener(\"click\", handleItemEdit);\r\n    element.querySelector(\".section-product-btns-delete\").addEventListener(\"click\", handleItemDeleteClick);\r\n}\r\n\r\n\r\n////Модальное окно \r\n// const openModalBtn = document.getElementById('openModalBtn');\r\nconst modal = document.getElementById('myModal');\r\nconst closeBtn = document.getElementsByClassName('close')[0];\r\ncloseBtn.addEventListener('click', function () {\r\n    modal.style.display = 'none';\r\n    document.body.style.overflow = 'auto';\r\n    document.querySelector(\".shop\").style.display = \"flex\";\r\n    //очищаем\r\n    const name = document.querySelector('.name');\r\n    const category = document.querySelector('.category');\r\n    const description = document.querySelector('.description');\r\n    const price = document.querySelector('.price');\r\n    const image = document.getElementById('preview-image');\r\n    const updateimage = document.querySelector('.file-image');\r\n    name.id = \"\"\r\n    name.value = \"\";\r\n    category.value = \"\";\r\n    description.innerText = \"\";\r\n    price.value = 0;\r\n    image.src = \"\";\r\n    updateimage.value = '';\r\n\r\n});\r\n\r\n// Обработчик для закрытия модального окна при клике за его пределами\r\nwindow.addEventListener('click', function (event) {\r\n    if (event.target === modal) {\r\n        modal.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n        // document.querySelector('.name').value = \"\";\r\n        // document.querySelector('.description').value = \"\";\r\n        // document.querySelector('.category').value = \"\";\r\n        // document.querySelector('.price').value = \"\";\r\n        // document.getElementById(\"update-image\").value = '';\r\n        // document.getElementById(\"preview-image\").src = \"\";\r\n    }\r\n    if (event.target === modalAdd) {\r\n        modalAdd.style.display = 'none';\r\n        document.body.style.overflow = 'auto';\r\n        document.querySelector('.name-add').value = \"\";\r\n        document.querySelector('.description-add').value = \"\";\r\n        document.querySelector('.category-add').value = \"\";\r\n        document.querySelector('.price-add').value = \"\";\r\n        document.getElementById(\"update-image-add\").value = '';\r\n        document.getElementById(\"preview-image-add\").src = \"\";\r\n    }\r\n});\r\n\r\nfunction handleItemEdit(e) {\r\n    openModal(e)\r\n}\r\nfunction openModal(e) {\r\n    modal.style.display = 'block';\r\n    document.body.style.overflow = 'hidden';\r\n    getProduct(e);\r\n}\r\n\r\n\r\n//Получение товарапо id\r\nasync function getProduct(e,) {\r\n    let response = await fetch('http://localhost:5555/api/products/' + String(e.target.closest('.section-product').id));\r\n    if (response.ok) { // если HTTP-статус в диапазоне 200-299\r\n        // получаем тело ответа \r\n        let data = await response.json();\r\n        // console.log(data);\r\n        const name = document.querySelector('.name');\r\n        const category = document.querySelector('.category');\r\n        const description = document.querySelector('.description');\r\n        const price = document.querySelector('.price');\r\n        const image = document.getElementById('preview-image');\r\n        data.forEach(element => {\r\n            name.id = element._id;\r\n            name.value = element.name;\r\n            category.value = element.category;\r\n            description.innerText = element.description;\r\n            price.value = parseInt(element.price);\r\n            image.src = element.productImage;\r\n        });\r\n    } else {\r\n        alert(\"Ошибка HTTP: \" + response.status);\r\n    }\r\n}\r\n\r\n//Модальное окно Изменение товара отображение картинки при выборе в модальном окне-+\r\nconst previewInput = document.getElementById('update-image');\r\npreviewInput.addEventListener('change', function () {\r\n    readImage(this);\r\n});\r\nfunction readImage(input) {\r\n    if (input.files && input.files[0]) {\r\n        let reader = new FileReader();\r\n        reader.onload = function (e) {\r\n            let previewImage = document.getElementById('preview-image');\r\n            previewImage.src = e.target.result;\r\n        };\r\n        reader.readAsDataURL(input.files[0]);\r\n    } else {\r\n        let previewImage = document.getElementById('preview-image');\r\n        previewImage.src = \"\";\r\n        input.files = \"\";\r\n        // input.value = \"\";\r\n    }\r\n}\r\n\r\n//кнопка UPDATE на модальном окне \r\nconst btnUpdate = document.querySelector(\".btn-update\");\r\nbtnUpdate.addEventListener('click', function () {\r\n    const name = document.querySelector('.name');\r\n    let nameId = name.id\r\n    const description = document.querySelector('.description');\r\n    const category = document.querySelector('.category');\r\n    const price = document.querySelector('.price');\r\n    // const image = document.getElementById('preview-image');\r\n    const fileInput = document.getElementById(\"update-image\");\r\n\r\n    const url = 'http://localhost:5555/api/products/' + String(nameId);\r\n    const formData = new FormData();\r\n    const imageFile = fileInput.files[0];\r\n    //если нет картинки то отправляем true\r\n    if (fileInput.files.length > 0) {\r\n        formData.append('productImage', imageFile);\r\n    } else {\r\n        formData.append('imageEmty', true);\r\n    }\r\n    formData.append('name', name.value);\r\n    formData.append('category', category.value);\r\n    formData.append('description', description.innerText);\r\n    formData.append('price', price.value);\r\n    //асинхрон Update на сервер\r\n    editPosts(url, formData);\r\n    // location.reload();\r\n})\r\n\r\nasync function editPosts(url, formData) {\r\n    await fetch(url, {\r\n        method: 'PUT',\r\n        body: formData\r\n    })\r\n        .then(response => {\r\n            if (response.ok) {\r\n                alert(\"Товар успешно изменен\")\r\n                location.reload();\r\n            } else {\r\n                console.error('Ошибка при выполнении запроса:', response.status);\r\n            }\r\n        })\r\n        .catch(error => {\r\n            console.error('Ошибка при выполнении запроса:', error);\r\n        });\r\n}\r\n\r\n\r\n//Удаление \r\nfunction handleItemDeleteClick(event) {\r\n    console.log(event.target.parentNode.parentNode.parentNode.id)\r\n    deleteProduct(event.target.parentNode.parentNode.parentNode.id)\r\n    event.target.parentNode.parentNode.parentNode.remove()\r\n}\r\nasync function deleteProduct(prodID) {\r\n    console.log(prodID)\r\n    const url = 'http://localhost:5555/api/products/' + String(prodID);\r\n    console.log(`${url}${prodID}`)\r\n    await fetch(url, {\r\n        method: 'DELETE'\r\n    })\r\n        .then(response => {\r\n            if (response.ok) {\r\n                alert(\"Товар успешен удален!\")\r\n                console.log('Запрос на удаление успешно выполнен');\r\n            } else {\r\n                console.error('Ошибка при выполнении запроса на удаление:', response.status);\r\n            }\r\n        })\r\n        .catch(error => {\r\n            console.error('Ошибка при выполнении запроса на удаление:', error);\r\n        });\r\n}\r\n\r\n\r\n// http://localhost:5555/api/products\r\n\r\n\r\n//Открытие моадльного окна товара\r\nconst modalAdd = document.getElementById('myModalAdd');\r\nconsole.log(modalAdd);\r\nlet btnAdd = document.querySelector('.section-products-add-btn');\r\nbtnAdd.addEventListener('click', openModalAdd)\r\nfunction openModalAdd() {\r\n    modalAdd.style.display = 'block';\r\n    document.body.style.overflow = 'hidden';\r\n}\r\n//Добавление товара\r\nlet btnSend = document.querySelector('.btn-add');\r\nbtnSend.addEventListener('click', addProductElement)\r\nfunction addProductElement() {\r\n    const url = 'http://localhost:5555/api/products';\r\n    const formData = new FormData();\r\n    const name = document.querySelector('.name-add');\r\n    const description = document.querySelector('.description-add');\r\n    const category = document.querySelector('.category-add');\r\n    const price = document.querySelector('.price-add');\r\n    const fileInput = document.getElementById(\"update-image-add\");\r\n    const imageFile = fileInput.files[0];\r\n\r\n    formData.append('name', name.value);\r\n    formData.append('description', description.value);\r\n    formData.append('category', category.value);\r\n    formData.append('productImage', imageFile);\r\n    formData.append('price', price.value);\r\n    sendProduct(url, formData);\r\n\r\n\r\n\r\n\r\n}\r\n\r\nasync function sendProduct(url, formData) {\r\n\r\n    await fetch(url, {\r\n        method: 'POST',\r\n        body: formData\r\n    })\r\n        .then(response => {\r\n            if (response.ok) {\r\n                alert(\"Товар успешно добавлен\")\r\n                document.querySelector('.name-add').value = \"\";\r\n                document.querySelector('.description-add').value = \"\";\r\n                document.querySelector('.category-add').value = \"\";\r\n                document.querySelector('.price-add').value = \"\";\r\n                document.getElementById(\"update-image-add\").value = '';\r\n                document.getElementById(\"preview-image-add\").src = \"\";\r\n            } else {\r\n                let data = response.json();\r\n                data.then(res => {\r\n                    if (res.name !== undefined) {\r\n                        alert(res.price.message);\r\n                    }\r\n                    if (res.category !== undefined) {\r\n                        alert(res.category.message);\r\n                    }\r\n                    if (res.description !== undefined) {\r\n                        alert(res.description.message);\r\n                    }\r\n                    if (res.productImage !== undefined) {\r\n                        alert(res.productImage.message);\r\n                    }\r\n                    if (res.price.nmessageame !== undefined) {\r\n                        alert(res.price.message);\r\n                    }\r\n\r\n                })\r\n                console.error('Ошибка при выполнении запроса:', response.status);\r\n            }\r\n        })\r\n        .catch(error => {\r\n            console.error('Ошибка при выполнении запроса:', error.message);\r\n        });\r\n}\r\n\r\n\r\nconst closeBtnAdd = document.getElementsByClassName('close-add')[0];\r\ncloseBtnAdd.addEventListener('click', function () {\r\n    modalAdd.style.display = 'none';\r\n    document.body.style.overflow = 'auto';\r\n    document.querySelector(\".shop\").style.display = \"flex\";\r\n    //очищаем\r\n    const name = document.querySelector('.name-add');\r\n    const category = document.querySelector('.category-add');\r\n    const description = document.querySelector('.description-add');\r\n    const price = document.querySelector('.price-add');\r\n    const image = document.getElementById('preview-image-add');\r\n    const updateimage = document.querySelector('.file-image-add');\r\n    name.value = \"\";\r\n    category.value = \"\";\r\n    description.innerText = \"\";\r\n    price.value = 0;\r\n    image.src = \"\";\r\n    updateimage.value = '';\r\n    location.reload();\r\n});\r\n\r\n//Добавление товара отображение картинки при выборе в модальном окне-+\r\nconst previewInputAdd = document.getElementById('update-image-add');\r\npreviewInputAdd.addEventListener('change', function () {\r\n    readImageAdd(this);\r\n});\r\nfunction readImageAdd(input) {\r\n    if (input.files && input.files[0]) {\r\n        let reader = new FileReader();\r\n        reader.onload = function (e) {\r\n            let previewImageAdd = document.getElementById('preview-image-add');\r\n            previewImageAdd.src = e.target.result;\r\n        };\r\n        reader.readAsDataURL(input.files[0]);\r\n    } else {\r\n        let previewImage = document.getElementById('preview-image-add');\r\n        previewImage.src = \"\";\r\n        input.files = \"\";\r\n    }\r\n}\r\n\r\n\r\n\r\n\r\n///выход\r\nconst exitBtn = document.querySelector('.header-nav-icons-exit');\r\nexitBtn.addEventListener('click', function () {\r\n    localStorage.removeItem(\"auth\");\r\n\r\n});\r\n\n\n//# sourceURL=webpack://front/./src/admin.js?");

/***/ }),

/***/ "./src/images/delete.png":
/*!*******************************!*\
  !*** ./src/images/delete.png ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/e730ebaffef25a613aba.png\";\n\n//# sourceURL=webpack://front/./src/images/delete.png?");

/***/ }),

/***/ "./src/images/edit.png":
/*!*****************************!*\
  !*** ./src/images/edit.png ***!
  \*****************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("module.exports = __webpack_require__.p + \"assets/4f6d39392844c64f3153.png\";\n\n//# sourceURL=webpack://front/./src/images/edit.png?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/admin.js");
/******/ 	
/******/ })()
;