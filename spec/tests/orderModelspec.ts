import { Order, OrderModel } from '../../src/models/order';
import { UserModel } from '../../src/models/user';

const orderStore = new OrderModel();
const userStore = new UserModel();

describe('Order Model', () => {

  let userId: number;
  let createdOrder: Order;

  beforeAll(async () => {
    const user = await userStore.create({
      firstname: 'test',
      lastname: 'Teste1',
      email: 'tester@example.com',
      password: '123456'
    });
    userId = user.id as number;
  });

  it('should create an order', async () => {
    const order: Order = {
      user_id: userId,
      status: 'active'
    };

    createdOrder = await orderStore.create(order);

    expect(createdOrder.user_id).toBe(userId);
    expect(createdOrder.status).toBe('active');
  });

  it('should return a list of orders', async () => {
    const orders = await orderStore.index();
    const found = orders.some(o => o.id === createdOrder.id);
    expect(found).toBeTrue();
  });

  it('should return a single order by id', async () => {
    const order = await orderStore.show(createdOrder.id as number);

    expect(order.user_id).toBe(userId);
    expect(order.status).toBe('active');
  });

});