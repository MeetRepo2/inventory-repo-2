import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class CreateProductDto {
    @ApiProperty({ example: 'Abc' })
    @IsString()
    name: string

    @ApiProperty({ example: 100 })
    quantity: number

    @ApiProperty({ example: 100 })
    price: number
}

export class UpdateProductsDto {
    @ApiProperty({ example: 'Abc' })
    name?: string

    @ApiProperty({ example: 100 })
    quantity?: number

    @ApiProperty({ example: 100 })
    price?: number
}

export class FindProductsQueryDto {
    @ApiPropertyOptional({ example: 0, default: 0 })
    offset?: number

    @ApiPropertyOptional({ example: 10, default: 10 })
    count?: number

    @ApiPropertyOptional({ example: 'Abc' })
    name?: string
}
