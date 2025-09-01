const express = require('express');
const app = express();
const { products } = require('./data');

app.get('/api/v1/query', (req, res) => {
    const { search, limit } = req.query;
    let sortedProducts = [...products];

    if (search) {
        sortedProducts = sortedProducts.filter(product => 
            product.name.startsWith(search.toLowerCase())
        );
    }

    if (limit) {
        sortedProducts = sortedProducts.slice(0, Number(limit));
    }

    if (sortedProducts.length < 1) {
        res.status(200).send('no products matched your search');
        // return res.status(200).json({ success: true, data: [] });
    }

    res.status(200).json(sortedProducts);
});

app.listen(5000, () => {
    console.log('Server is listening on port 5000...');
});


// http://localhost:5000/api/v1/query?search=a&limit=2
// query parameters
// {
//   search: 'a',
//   limit: '2'
// }
// const { search, limit } = req.query;

