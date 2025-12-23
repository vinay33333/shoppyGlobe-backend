const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/productModel');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Mongo Connected for Seeding'))
    .catch(err => console.log(err));

const products = [
    {
        name: "Apple iPhone 14",
        price: 999,
        description: "Latest Apple smartphone with A15 Bionic chip.",
        stock: 50
    },
    {
        name: "Samsung Galaxy S23",
        price: 899,
        description: "Flagship Samsung phone with high-res camera.",
        stock: 40
    },
    {
        name: "Sony WH-1000XM5",
        price: 349,
        description: "Noise cancelling wireless headphones.",
        stock: 25
    }
];

const importData = async () => {
    try {
        await Product.deleteMany(); // Clears old data
        await Product.insertMany(products); // Adds new data
        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error with data import:', error);
        process.exit(1);
    }
};

importData();