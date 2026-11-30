import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import { ProductsService } from './products.service.js';
import { CreateProductDto, FindProductsQueryDto, UpdateProductsDto } from './products-dto/products-dto.js';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('products')
export class ProductsController {
    constructor(private productService: ProductsService) { };

    @Post()
    create(@Body() body: CreateProductDto) {
        return this.productService.create(body);
    }

    @Get()
    findAll(@Query() query: FindProductsQueryDto) {
        return this.productService.findAll(query);
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.productService.findOne(id);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateProductsDto
    ) {
        return this.productService.update(id, body);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.productService.remove(id)
    }
}
