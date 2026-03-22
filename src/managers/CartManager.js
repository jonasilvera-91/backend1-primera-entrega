const fs = require('fs');
const path = require('path');

class CartManager {
  constructor() {
    this.path = path.join(__dirname, '../data/carts.json');
  }

  async getCarts() {
    try {
      const data = await fs.promises.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async createCart() {
    try {
      const carts = await this.getCarts();

      const newId =
        carts.length > 0
          ? carts[carts.length - 1].id + 1
          : 1;

      const newCart = {
        id: newId,
        products: []
      };

      carts.push(newCart);

      await fs.promises.writeFile(
        this.path,
        JSON.stringify(carts, null, 2)
      );

      return newCart;
    } catch (error) {
      throw new Error('Error al crear el carrito');
    }
  }

  async getCartById(id) {
    try {
      const carts = await this.getCarts();

      const cart = carts.find(cart => cart.id === id);

      return cart || null;
    } catch (error) {
      throw new Error('Error al obtener el carrito');
    }
  }

  async addProductToCart(cartId, productId) {
    try {
        const carts = await this.getCarts();

        const cartIndex = carts.findIndex(cart => cart.id === cartId);

        if (cartIndex === -1) {
        return null;
        }

        const productIndex = carts[cartIndex].products.findIndex(
        prod => prod.product === productId
        );

        if (productIndex === -1) {
        carts[cartIndex].products.push({
            product: productId,
            quantity: 1
        });
        } else {
        carts[cartIndex].products[productIndex].quantity += 1;
        }

        await fs.promises.writeFile(
        this.path,
        JSON.stringify(carts, null, 2)
        );

        return carts[cartIndex];
    } catch (error) {
        throw new Error('Error al agregar el producto al carrito');
    }
  }

  async removeProductFromCart(cartId, productId) {
    try {
        const carts = await this.getCarts();

        const cartIndex = carts.findIndex(cart => cart.id === cartId);

        if (cartIndex === -1) {
        return null;
        }

        const updatedProducts = carts[cartIndex].products.filter(
        prod => prod.product !== productId
        );

        carts[cartIndex].products = updatedProducts;

        await fs.promises.writeFile(
        this.path,
        JSON.stringify(carts, null, 2)
        );

        return carts[cartIndex];
    } catch (error) {
        throw new Error('Error al eliminar el producto del carrito');
    }
  }
}

module.exports = CartManager;