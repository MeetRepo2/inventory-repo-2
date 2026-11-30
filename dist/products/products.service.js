var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    ;
    async create(data) {
        try {
            return await this.prisma.product.create({ data });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Product with this name already exists');
            }
            throw error;
        }
    }
    findAll(query = {}) {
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
    findOne(id) {
        return this.prisma.product.findUnique({ where: { id } });
    }
    async update(id, data) {
        try {
            return await this.prisma.product.update({ where: { id }, data });
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Product with this name already exists');
            }
            throw error;
        }
    }
    remove(id) {
        return this.prisma.product.delete({ where: { id } });
    }
};
ProductsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map