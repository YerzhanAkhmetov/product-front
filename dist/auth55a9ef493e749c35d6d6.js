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

/***/ "./src/auth.js":
/*!*********************!*\
  !*** ./src/auth.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/index.scss */ \"./src/styles/index.scss\");\n\r\nconst form = {\r\n    // email: document.getElementById('email'),\r\n    password: document.getElementById('password-auth'),\r\n    name: document.getElementById('name-auth'),\r\n    button: document.querySelector('.button-auth'),\r\n    inputs: document.querySelectorAll('input-auth')\r\n}\r\n\r\nform.password.oninput = (e) => {\r\n    const { value } = e.target;\r\n    if (value) {\r\n        form.password.classList.add('filed')\r\n    } else {\r\n        form.password.classList.remove('filed')\r\n    }\r\n    checkFormInput()\r\n}\r\nform.name.oninput = (e) => {\r\n    const { value } = e.target;\r\n    if (value) {\r\n        form.name.classList.add('filed')\r\n    } else {\r\n        form.name.classList.remove('filed')\r\n    }\r\n    checkFormInput()\r\n}\r\n// событие для input\r\n\r\n\r\nfunction checkFormInput() {\r\n    const nameValue = form.name.getElementsByTagName('input')[0].value;\r\n    // const emailValue = form.email.getElementsByTagName('input')[0].value;\r\n    const passwordValue = form.password.getElementsByTagName('input')[0].value;\r\n    if (nameValue && passwordValue) {\r\n        form.button.classList.remove('disable')\r\n    } else {\r\n        form.button.classList.add('disable')\r\n    }\r\n}\r\n\r\n\r\nform.button.onclick = (e) => {\r\n    // получаем значения input\r\n    const nameValue = form.name.getElementsByTagName('input')[0].value;\r\n    // const emailValue = form.email.getElementsByTagName('input')[0].value;\r\n    const passwordValue = form.password.getElementsByTagName('input')[0].value;\r\n    const localStorageValue = JSON.parse(localStorage.getItem(\"auth\"));\r\n    // console.log(localStorageValue);\r\n    if (localStorageValue === null) {\r\n        alert('Ошибка авториизации, пожалуйста зарегистрируйтесь!')\r\n    } else\r\n        if (nameValue && passwordValue == localStorageValue.password) {\r\n            if (isNaN(passwordValue)) {\r\n                alert('Пароль должен состоять только из чисел!!')\r\n\r\n            } else {\r\n                alert(\"Вы успешно вошли!\")\r\n                form.name.getElementsByTagName('input')[0].value = \"\";\r\n                // form.email.getElementsByTagName('input')[0].value = \"\";\r\n                form.password.getElementsByTagName('input')[0].value = \"\";\r\n                form.name.classList.remove('filed')\r\n                // form.email.classList.remove('filed')\r\n                form.password.classList.remove('filed')\r\n                form.button.classList.add('disable')\r\n                // window.open('admin.html')\r\n\r\n                window.location.href = 'admin.html';\r\n\r\n            }\r\n\r\n        } else {\r\n\r\n            alert('Пароль или логин не совпадают!')\r\n        }\r\n\r\n\r\n}\r\n\r\nconst exitBtn = document.querySelector('.header-nav-icons-exit');\r\nexitBtn.addEventListener('click', function () {\r\n    localStorage.removeItem(\"auth\");\r\n});\n\n//# sourceURL=webpack://front/./src/auth.js?");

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
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/auth.js");
/******/ 	
/******/ })()
;