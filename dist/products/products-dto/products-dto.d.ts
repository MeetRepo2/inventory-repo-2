export declare class CreateProductDto {
    name: string;
    quantity: number;
    price: number;
}
export declare class UpdateProductsDto {
    name?: string;
    quantity?: number;
    price?: number;
}
export declare class FindProductsQueryDto {
    offset?: number;
    count?: number;
    name?: string;
}
