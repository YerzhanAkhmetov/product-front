
class Product {
    constructor(counter, id, name, price, description, category, productImage, parentSelector) {
        this.id = id;
        this.counter = counter;
        this.name = name;
        this.price = price;
        this.description = description;
        this.category = category;
        this.productImage = productImage;
        this.parent = document.querySelector(parentSelector);
        // console.log(parentSelector);

    }

    getInfo() {
        console.log("name " + this.name + " price " + this.price + " category " + this.category + " description " + this.description + " productImage " + this.productImage);
    }
    render() {
        const element = document.createElement("div");
        element.className = "section-product";
        element.id = `${this.id}`;
        element.innerHTML = `
       
            <div class="section-product-id">${this.counter}</div>
            <div class="section-product-name">${this.name}</div>
            <div class="section-product-detail">
                <div class="section-product-category">${this.category}</div>
                <div class="section-product-price">${this.price}</div>
                <div class="section-product-btns">
                    <img src="./images/edit.png" alt="" class="section-product-btns-edit">
                    <img src="./images/delete.png" alt="" class="section-product-btns-delete">
                </div>
            </div>
      `;
        // console.log(this.parent);
        // Добавляем обработчик события клика на кнопке редактирования
        // const editBtn = element.querySelector(".section-product-btns-edit");
        // editBtn.addEventListener("click", this.handleItemEdit.bind(this));

        this.parent.append(element);




    }
}

// Экспортируем класс Product
export default Product;