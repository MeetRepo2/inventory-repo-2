import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { FindProductsQueryDto } from './products-dto/products-dto.js';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: {
        name: string;
        quantity?: number;
        price: number;
    }): Promise<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }>;
    findAll(query?: FindProductsQueryDto): Prisma.PrismaPromise<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }[]>;
    findOne(id: number): Prisma.Prisma__ProductClient<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, Prisma.PrismaClientOptions>;
    update(id: number, data: {
        name?: string;
        quantity?: number;
        price?: number;
    }): Promise<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }>;
    remove(id: number): Prisma.Prisma__ProductClient<{
        name: string;
        quantity: number;
        price: number;
        id: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, Prisma.PrismaClientOptions>;
}
