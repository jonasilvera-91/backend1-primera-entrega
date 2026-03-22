const createUserBtn = document.getElementById('createUserBtn');
const loadUsersBtn = document.getElementById('loadUsersBtn');
const usersList = document.getElementById('usersList');
const message = document.getElementById('message');

createUserBtn.addEventListener('click', async () => {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;

  if (!name || !email) {
    message.textContent = 'Debes completar nombre y email';
    return;
  }

  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email })
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.error || 'Error al crear usuario';
      return;
    }

    message.textContent = `Usuario creado: ${data.name} (${data.email})`;

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
  } catch (error) {
    message.textContent = 'Error de conexión al crear usuario';
  }
});

loadUsersBtn.addEventListener('click', async () => {
  try {
    const response = await fetch('/api/users');
    const users = await response.json();

    usersList.innerHTML = '';

    if (users.length === 0) {
      usersList.innerHTML = '<li>No hay usuarios cargados</li>';
      return;
    }

    users.forEach(user => {
      const li = document.createElement('li');
      li.textContent = `${user.id} - ${user.name} - ${user.email}`;
      usersList.appendChild(li);
    });
  } catch (error) {
    message.textContent = 'Error de conexión al consultar usuarios';
  }
});