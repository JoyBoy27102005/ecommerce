const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@estore.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'Regular User',
    email: 'user@estore.com',
    password: 'user123',
    role: 'user'
  }
];

const categories = [
  { categoryName: 'Electronics', image: '' },
  { categoryName: 'Clothing', image: '' },
  { categoryName: 'Home & Kitchen', image: '' }
];

const products = [
  {
    productName: 'Wireless Headphones',
    description: 'Comfortable over-ear headphones with noise cancellation.',
    price: 79.99,
    stock: 50
  },
  {
    productName: 'Classic T-Shirt',
    description: 'Soft cotton tee available in multiple colors.',
    price: 19.99,
    stock: 120
  },
  {
    productName: 'Blender',
    description: 'High-speed blender for smoothies and sauces.',
    price: 49.99,
    stock: 30
  }
];

const importData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    // IMPORTANT: create() triggers password hashing
    const createdUsers = await User.create(users);

    const createdCategories = await Category.insertMany(categories);

    const sampleProducts = products.map((product, index) => ({
      ...product,
      categoryId: createdCategories[index % createdCategories.length]._id,
      image: ''
    }));

    await Product.insertMany(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();