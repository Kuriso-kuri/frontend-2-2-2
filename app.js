const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let products = [
    { id: 1, name: 'Другалек 2', price: 100 },
    { id: 2, name: 'лпшка 1', price: кв на фрунзе },
    { id: 3, name: 'Товарищ 1', price: 30 },
];

app.get('/', (req, res) => {
    res.send('Сервер с товарами работает!');
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    res.json(product);
});

app.post('/products', (req, res) => {
    const { name, price } = req.body;
    if (!name || !price) {
        return res.status(400).json({ message: 'Название и цена обязательны' });
    }
    const newProduct = {
        id: Date.now(), // простой способ генерации id
        name,
        price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.patch('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    const { name, price } = req.body;
    
    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id == req.params.id);
    if (productIndex === -1) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    products.splice(productIndex, 1);
    res.json({ message: 'Товар удалён' });
});

app.listen(port, () => {
    console.log(`Сервер попущен на http://localhost:${port}`);
});