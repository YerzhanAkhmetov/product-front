
class Product {
    constructor(id, name, price, description, category, productImage, parentSelector) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.category = category;
        this.productImage = productImage;
        this.parent = document.querySelector(parentSelector);
        console.log(parentSelector);

    }

    getInfo() {
        console.log("name " + this.name + " price " + this.price + " category " + this.category + " description " + this.description + " productImage " + this.productImage);
    }
    render() {
        const element = document.createElement("div");
        element.className = "cards";
        element.id = `${this.id}`;
        element.innerHTML = `
   
        <div class="cards-top">
            <img class="cards-img" src="${this.productImage}"
                alt="" />
        </div>
        <div class="cards-bottom">
            <h2 class="cards-h2">${this.name}</h2>
            <div class="cards-price">${this.price} ₸</div>
            <div class="cards-baskets">
                <div class="cards-basket">
                    <p class="cards-basket-text">В корзину</p>
                    <img class="cards-basket-img" src="./images/basket.png" alt="">
                </div>
                <img src="./images/like.png" alt="" class="cards-baskets-like">
            </div>
        </div>`;
        console.log(this.parent);
        this.parent.append(element);
    }
}

// Экспортируем класс Product
export default Product;