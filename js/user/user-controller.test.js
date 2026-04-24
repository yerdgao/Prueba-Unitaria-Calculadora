const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

// Prueba 2
test('add a new user that is not in the list', () => {
    const user = new User(555, "Maria", "maria@example.com");
    userController.add(user);
    expect(userController.getUsers()).toContain(user);
});

test('remove a user that is not in the list', () => {
    const userNotInList = new User(999, "NonExistent", "none@example.com");
    const initialLength = userController.getUsers().length;
    userController.remove(userNotInList);
    // La lista debería mantener el mismo tamaño ya que no encontró al usuario para borrarlo
    expect(userController.getUsers().length).toBe(initialLength);
});

test('find user by email: existing email', () => {
    const email = "test@generation.org";
    const user = new User(1, "Test User", email);
    userController.add(user);
    expect(userController.findByEmail(email)).toEqual(user);
});

test('find user by email: non-existing email', () => {
    expect(userController.findByEmail("fake@email.com")).toBeUndefined();
});

test('find user by id: existing id', () => {
    const id = 777;
    const user = new User(id, "Id User", "id@example.com");
    userController.add(user);
    expect(userController.findById(id)).toEqual(user);
});

test('find user by id: non-existing id', () => {
    expect(userController.findById(0)).toBeUndefined();
});
