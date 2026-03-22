const fs = require('fs');
const path = require('path');

class ProductManager {
  constructor() {
    this.path = path.join(__dirname, '../data/products.json');
  }

  async getProducts() {
    try {
      const data = await fs.promises.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async getProductById(id) {
    try {
      const products = await this.getProducts();

      const product = products.find(prod => prod.id === id);

      return product || null;
    } catch (error) {
      throw new Error('Error al obtener el producto por ID');
    }
  }

  async updateProduct(id, updatedFields) {
    try {
      const products = await this.getProducts();

      const productIndex = products.findIndex(prod => prod.id === id);

      if (productIndex === -1) {
        return null;
      }

      const updatedProduct = {
        ...products[productIndex],
        ...updatedFields,
        id: products[productIndex].id
      };

      products[productIndex] = updatedProduct;

      await fs.promises.writeFile(
        this.path,
        JSON.stringify(products, null, 2)
      );

      return updatedProduct;
    } catch (error) {
      throw new Error('Error al actualizar el producto');
    }
  }

  async deleteProduct(id) {
    try {
      const products = await this.getProducts();

      const productExists = products.some(prod => prod.id === id);

      if (!productExists) {
        return null;
      }

      const filteredProducts = products.filter(prod => prod.id !== id);

      await fs.promises.writeFile(
        this.path,
        JSON.stringify(filteredProducts, null, 2)
      );

      return { message: 'Producto eliminado correctamente' };
    } catch (error) {
      throw new Error('Error al eliminar el producto');
    }
  }

  async addProduct(product) {
    try {
      const products = await this.getProducts();

      const newId =
        products.length > 0
          ? products[products.length - 1].id + 1
          : 1;

      const newProduct = {
        id: newId,
        ...product
      };

      products.push(newProduct);

      await fs.promises.writeFile(
        this.path,
        JSON.stringify(products, null, 2)
      );

      return newProduct;
    } catch (error) {
      throw new Error('Error al agregar el producto');
    }
  }
}

module.exports = ProductManager;