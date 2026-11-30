import { ProductsDto } from './products-dto.js';

describe('ProductsDto', () => {
  it('should be defined', () => {
    expect(new ProductsDto()).toBeDefined();
  });
});
