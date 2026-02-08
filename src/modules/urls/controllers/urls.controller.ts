
import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request, Res, HttpStatus } from '@nestjs/common';
import { UrlsService } from '../services/urls.service';
import { CreateUrlDto } from '../dtos/create-url.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Response } from 'express';

@ApiTags('urls')
@Controller('urls')
export class UrlsController {
    constructor(private readonly urlsService: UrlsService) { }

    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() createUrlDto: CreateUrlDto, @Request() req) {
        return this.urlsService.shorten(createUrlDto, req.user.userId);
    }

    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @Get()
    findAll(@Request() req) {
        return this.urlsService.findAll(req.user.userId);
    }

    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    @Delete(':id')
    remove(@Param('id') id: string, @Request() req) {
        return this.urlsService.remove(id, req.user.userId);
    }
}


