import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';

@Controller('episodes')
export class EpisodesController {
    @Get()
    findAll(@Query('sort') sort: 'asc' | 'desc' = 'desc'): string {
        console.log(`Sorting episodes in ${sort} order`);
        return 'This action returns all episodes';
    }

    @Get('featured')
    findFeatured(): string {
        return 'This action returns featured episodes';
    }

    @Get(':id')
    findOne(@Param('id') id: string): string {
        console.log(`Fetching episode with ID: ${id}`);
        return `This action returns episode #${id}`;
    }

    @Post()
    create(@Body() input: any): string {
        console.log('Creating a new episode with data:', input);
        return 'This action adds a new episode';
    }
}
