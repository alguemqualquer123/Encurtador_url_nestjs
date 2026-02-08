
import { Module } from '@nestjs/common';
import { UrlsService } from './services/urls.service';
import { UrlsController } from './controllers/urls.controller';
import { RedirectController } from './controllers/redirect.controller';

@Module({
    controllers: [UrlsController, RedirectController],
    providers: [UrlsService],
    exports: [UrlsService],
})
export class UrlsModule { }
