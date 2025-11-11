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

/***/ "./src/register.js":
/*!*************************!*\
  !*** ./src/register.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/index.scss */ \"./src/styles/index.scss\");\n\r\nconst formReg = {\r\n    // email: document.getElementById('email'),\r\n    password: document.getElementById('password-register'),\r\n    name: document.getElementById('name-register'),\r\n    button: document.querySelector('.button-register'),\r\n    inputs: document.querySelectorAll('input-register')\r\n}\r\n\r\n\r\n\r\n// событие для input\r\n// form.email.oninput = (e) => {\r\n//     const { value } = e.target;\r\n//     if (value) {\r\n//         form.email.classList.add('filed')\r\n//     } else {\r\n//         form.email.classList.remove('filed')\r\n//     }\r\n//     checkFormInput()\r\n// }\r\nformReg.password.oninput = (e) => {\r\n    const { value } = e.target;\r\n    if (value) {\r\n        formReg.password.classList.add('filed')\r\n    } else {\r\n        formReg.password.classList.remove('filed')\r\n    }\r\n    checkFormInput()\r\n}\r\nformReg.name.oninput = (e) => {\r\n    const { value } = e.target;\r\n    if (value) {\r\n        formReg.name.classList.add('filed')\r\n    } else {\r\n        formReg.name.classList.remove('filed')\r\n    }\r\n    checkFormInput()\r\n}\r\n// событие для input\r\n\r\n\r\nfunction checkFormInput() {\r\n    const nameValue = formReg.name.getElementsByTagName('input')[0].value;\r\n    console.log(nameValue);\r\n\r\n\r\n    // const emailValue = form.email.getElementsByTagName('input')[0].value;\r\n    const passwordValue = formReg.password.getElementsByTagName('input')[0].value;\r\n    console.log(passwordValue);\r\n    if (nameValue && passwordValue) {\r\n        formReg.button.classList.remove('disable')\r\n    } else {\r\n        formReg.button.classList.add('disable')\r\n    }\r\n}\r\n\r\n\r\nformReg.button.onclick = (e) => {\r\n    // получаем значения input\r\n    const nameValue = formReg.name.getElementsByTagName('input')[0].value;\r\n    // const emailValue = form.email.getElementsByTagName('input')[0].value;\r\n    const passwordValue = formReg.password.getElementsByTagName('input')[0].value;\r\n    console.log(\"1\");\r\n    if (nameValue && passwordValue) {\r\n        if (isNaN(passwordValue)) {\r\n            alert('Пароль должен состоять только из чисел!!')\r\n        } else {\r\n\r\n            let objRegister = {\r\n                name: nameValue,\r\n                password: passwordValue\r\n            }\r\n            localStorage.setItem(\"auth\", JSON.stringify(objRegister));\r\n            // localStorage.setItem(formReg.name.getElementsByTagName('input')[0].value, formReg.password.getElementsByTagName('input')[0].value);\r\n            alert(\"Вы успешно зарегистрировались!\")\r\n            formReg.name.getElementsByTagName('input')[0].value = \"\";\r\n            // form.email.getElementsByTagName('input')[0].value = \"\";\r\n            formReg.password.getElementsByTagName('input')[0].value = \"\";\r\n            formReg.name.classList.remove('filed')\r\n            // form.email.classList.remove('filed')\r\n            formReg.password.classList.remove('filed')\r\n            formReg.button.classList.add('disable')\r\n            // window.open('admin.html')\r\n\r\n            window.location.href = 'auth.html';\r\n\r\n        }\r\n\r\n    } else {\r\n\r\n        alert('Пусто')\r\n    }\r\n\r\n\r\n}\n\n//# sourceURL=webpack://front/./src/register.js?");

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
/******/ 	var __webpack_exports__ = __webpack_require__("./src/register.js");
/******/ 	
/******/ })()
;