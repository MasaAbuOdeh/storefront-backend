import { Product, ProductModel } from '../../src/models/product';

const store = new ProductModel();

describe('Product Model', () => {

  let createdProduct: Product;

  it('should create a product', async () => {
    const product: Product = {
      name: 'Test Product',
      price: 199,
      category: 'Test Category'
    };

    createdProduct = await store.create(product);

    expect(createdProduct.name).toBe('Test Product');
    expect(createdProduct.price).toBe(199);
    expect(createdProduct.category).toBe('Test Category');
  });

  it('should return a list of products', async () => {
    const products = await store.index();

    const found = products.some(p => p.id === createdProduct.id);
    expect(found).toBeTrue();
  });

  it('should return a single product by id', async () => {
    const product = await store.show(createdProduct.id as number);

    expect(product.name).toBe('Test Product');
    expect(product.price).toBe(99);
    expect(product.category).toBe('Test Category');
  });

});