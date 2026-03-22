const express = require('express');
const router = express.Router();
const CartManager = require('../managers/CartManager');
const ProductManager = require('../managers/ProductManager');

const cartManager = new CartManager()
const productManager = new ProductManager();

router.post('/', async (req, res) => {
  try {
    const newCart = await cartManager.createCart();
    res.status(201).json(newCart);
  } catch (error) {
    res.status(500).json({
      error: 'Error al crear el carrito'
    });
  }
});

router.get('/:cid', async (req, res) => {
  try {
    const cid = Number(req.params.cid);

    const cart = await cartManager.getCartById(cid);

    if (!cart) {
      return res.status(404).json({
        error: 'Carrito no encontrado'
      });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener el carrito'
    });
  }
});

router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const cid = Number(req.params.cid);
    const pid = Number(req.params.pid);

    const cart = await cartManager.getCartById(cid);

    if (!cart) {
      return res.status(404).json({
        error: 'Carrito no encontrado'
      });
    }

    const product = await productManager.getProductById(pid);

    if (!product) {
      return res.status(404).json({
        error: 'Producto no encontrado'
      });
    }

    const updatedCart = await cartManager.addProductToCart(cid, pid);

    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({
      error: 'Error al agregar el producto al carrito'
    });
  }
});

router.delete('/:cid/product/:pid', async (req, res) => {
  try {
    const cid = Number(req.params.cid);
    const pid = Number(req.params.pid);

    const updatedCart = await cartManager.removeProductFromCart(cid, pid);

    if (!updatedCart) {
      return res.status(404).json({
        error: 'Carrito no encontrado'
      });
    }

    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({
      error: 'Error al eliminar el producto del carrito'
    });
  }
});


module.exports = router;