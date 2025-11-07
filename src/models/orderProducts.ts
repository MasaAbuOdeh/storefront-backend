import client from '../database';

export type OrderProduct = {
  id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
};

export class OrderProductsModel {

  async index(): Promise<OrderProduct[]> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT * FROM order_items';
      const result = await conn.query(sql);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Cannot get order products: ${(err as Error).message}`);
    }
  }

  async show(order_id: number): Promise<OrderProduct[]> {
    try {
      const conn = await client.connect();
      const sql = 'SELECT * FROM order_items WHERE order_id=($1)';
      const result = await conn.query(sql, [order_id]);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Cannot find order products for order ${order_id}: ${(err as Error).message}`);
    }
  }

  async create(op: OrderProduct): Promise<OrderProduct> {
    try {
      const conn = await client.connect();
      const sql = 'INSERT INTO order_items (order_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *';
      const result = await conn.query(sql, [op.order_id, op.product_id, op.quantity]);
      conn.release();
      return result.rows[0];
    } catch (err) {
      throw new Error(`Cannot add product ${op.product_id} to order ${op.order_id}: ${(err as Error).message}`);
    }
  }
  async showWithDetails(order_id: number): Promise<any[]> {
    try {
      const conn = await client.connect();
      const sql = `
        SELECT 
          order_items.order_id, 
          order_items.quantity, 
          products.id AS product_id, 
          products.name, 
          products.price
        FROM order_items
        JOIN products
        ON order_items.product_id = products.id
        WHERE order_items.order_id = $1
      `;
      const result = await conn.query(sql, [order_id]);
      conn.release();
      return result.rows;
    } catch (err) {
      throw new Error(`Cannot find order products for order ${order_id}: ${(err as Error).message}`);
    }
  }
}
