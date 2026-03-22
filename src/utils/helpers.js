module.exports = {
  formatPrice: (price) => {
    return `$ ${price}`;
  },

  formatStatus: (status) => {
    return status ? 'Activo' : 'Inactivo';
  }
};