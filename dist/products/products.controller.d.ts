import { ProductsService } from './products.service.js';
import { CreateProductDto, FindProductsQueryDto, UpdateProductsDto } from './products-dto/products-dto.js';
export declare class ProductsController {
    private productService;
    constructor(productService: ProductsService);
    create(body: CreateProductDto): Promise<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }>;
    findAll(query: FindProductsQueryDto): import("@prisma/client").Prisma.PrismaPromise<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__ProductClient<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, body: UpdateProductsDto): Promise<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__ProductClient<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
