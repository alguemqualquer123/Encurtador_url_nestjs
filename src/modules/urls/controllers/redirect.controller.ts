
import { Controller, Get, Param, Res, HttpStatus } from '@nestjs/common';
import { UrlsService } from '../services/urls.service';
import { Response } from 'express';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('redirection')
@Controller('r')
export class RedirectController {
    constructor(private readonly urlsService: UrlsService) { }

    @Get(':code')
    async redirect(@Param('code') code: string, @Res() res: Response) {
        const originalUrl = await this.urlsService.getOriginalUrl(code);
        return res.redirect(HttpStatus.FOUND, originalUrl);
    }
}
