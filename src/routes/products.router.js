const express = require('express');
const router = express.Router();
const ProductManager = require('../managers/ProductManager');
const upload = require('../middleware/upload');

const productManager = new ProductManager();

router.get('/', async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

router.get('/:pid', async (req, res) => {
  try {
    const pid = Number(req.params.pid);

    const product = await productManager.getProductById(pid);

    if (!product) {
      return res.status(404).json({
        error: 'Producto no encontrado'
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener el producto'
    });
  }
});

router.post('/',  upload.single('image'), async (req, res) => {
  try {
    const { title, description, code, price, stock, category } = req.body;

    if (!title || !description || !code || !price || !stock || !category) {
      return res.status(400).json({
        error: 'Todos los campos son obligatorios'
      });
    }

const image = req.file ? req.file.filename : null;

const newProduct = await productManager.addProduct({
      title,
      description,
      code,
      price,
      stock,
      category,
      status: true,
      image
    });


    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar producto' });
  }
});

router.put('/:pid', upload.single('image'), async (req, res) => {
  try {
    const pid = Number(req.params.pid);

    const updatedFields = { ...req.body };

    if (req.file) {
      updatedFields.image = req.file.filename;
    }

    const updatedProduct = await productManager.updateProduct(pid, updatedFields);

    if (!updatedProduct) {
      return res.status(404).json({
        error: 'Producto no encontrado'
      });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({
      error: 'Error al actualizar el producto'
    });
  }
});

router.delete('/:pid', async (req, res) => {
  try {
    const pid = Number(req.params.pid);

    const result = await productManager.deleteProduct(pid);

    if (!result) {
      return res.status(404).json({
        error: 'Producto no encontrado'
      });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: 'Error al eliminar el producto'
    });
  }
});


module.exports = router;