
import { User, UserModel } from '../../src/models/user';

const store = new UserModel();

describe('User Model', () => {

  let createdUser: User;

  it('should create a user', async () => {
    const user: User = {
      firstname: 'Test',
      lastname: 'User',
      email: 'testuser@example.com',
      password: '123456'
    };

    createdUser = await store.create(user);

    expect(createdUser.firstname).toBe('Test');
    expect(createdUser.lastname).toBe('User');
    expect(createdUser.email).toBe('testuser@example.com');
  });

  it('should return a list of users', async () => {
    const users = await store.index();
    const found = users.some(u => u.id === createdUser.id);
    expect(found).toBeTrue();
  });

  it('should return a single user by id', async () => {
    const user = await store.show(createdUser.id as number);

    expect(user.firstname).toBe('Test');
    expect(user.lastname).toBe('User');
    expect(user.email).toBe('testuser@example.com');
  });

});