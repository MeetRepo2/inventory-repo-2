import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { FindProductsQueryDto } from './products-dto/products-dto.js';

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { };

    async create(data: { name: string; quantity?: number; price: number }) {
        try {
            return await this.prisma.product.create({ data });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Product with this name already exists');
            }
            throw error;
        }
    }

    findAll(query: FindProductsQueryDto = {}) {
        const offset = Number(query.offset) || 0;
        const count = Number(query.count) || 10;

        return this.prisma.product.findMany({
            where: query.name
                ? { name: { contains: query.name, mode: 'insensitive' } }
                : undefined,
            skip: offset,
            take: count,
        });
    }

    findOne(id: number) {
        return this.prisma.product.findUnique({ where: { id } });
    }

    async update(id: number, data: { name?: string, quantity?: number, price?: number }) {
        try {
            return await this.prisma.product.update({ where: { id }, data });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Product with this name already exists');
            }
            throw error;
        }
    }

    remove(id: number) {
        return this.prisma.product.delete({ where: { id } });
    }
}