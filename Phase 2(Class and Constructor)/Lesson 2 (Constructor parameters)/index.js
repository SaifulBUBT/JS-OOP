// একটি Product Class তৈরি করবে।

// Requirements:
// 1. name — Required Parameter।
// 2. price — Required Parameter।
// 3. category — Default Value হবে "General"।
// 4. stock — Default Value হবে 0।
// 5. tags — Rest Parameter হিসেবে গ্রহণ করবে।
// 6. Constructor-এ Destructuring ব্যবহার করবে।
// 7. Negative Price বা Stock গ্রহণ করবে না।
// 8. showProductInfo() Method দিয়ে সব তথ্য Print করবে।

class Product {
    constructor(
        { name, price, category = "General", stock = 0 } = {},
        ...tags
    ) {

        if (typeof name !== "string" || name.trim() === "") {
            throw new Error("Product name is required");
        }

        if (
            typeof price !== "number" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            throw new Error("Invalid product price");
        }

        if (
            typeof stock !== "number" ||
            !Number.isFinite(stock) ||
            stock < 0
        ) {
            throw new Error("Invalid product stock");
        }

        this.name = name;
        this.price = price;
        this.category = category;
        this.stock = stock;
        this.tags = tags;
    }

    showProductInfo() {
        return `Product: ${this.name},
Price: $${this.price},
Category: ${this.category},
Stock: ${this.stock},
Tags: ${this.tags.join(", ")}`;
    }
}

const product1 = new Product(
    {
        name: "Laptop",
        price: 1500,
        category: "Electronics",
        stock: 10
    },
    "Gaming",
    "Portable",
    "High Performance"
);

console.log(product1.showProductInfo());

const product2 = new Product(
    {
        name: "Book",   
        price: 20
    },
    "Education",
    "Paperback"
);

console.log(product2.showProductInfo());
