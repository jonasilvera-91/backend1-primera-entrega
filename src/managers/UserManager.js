const fs = require('fs');
const path = require('path');

class UserManager {
  constructor() {
    this.path = path.join(__dirname, '../data/users.json');
  }

  async getUsers() {
    try {
      const data = await fs.promises.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async addUser(user) {
    try {
      const users = await this.getUsers();

      const newId =
        users.length > 0
          ? users[users.length - 1].id + 1
          : 1;

      const newUser = {
        id: newId,
        ...user
      };

      users.push(newUser);

      await fs.promises.writeFile(
        this.path,
        JSON.stringify(users, null, 2)
      );

      return newUser;
    } catch (error) {
      throw new Error('Error al agregar usuario');
    }
  }
}

module.exports = UserManager;