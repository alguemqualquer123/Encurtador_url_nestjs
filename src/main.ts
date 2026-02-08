
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ZodValidationPipe } from 'nestjs-zod';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
    const app = await NestFactory.create(AppModule, { bufferLogs: true });

    // Setup logger
    app.useLogger(app.get(Logger));

    app.setGlobalPrefix('api/v1', {
        exclude: ['r/(.*)'],
    });

    // Global Validation Pipe
    app.useGlobalPipes(new ZodValidationPipe());

    // CORS
    app.enableCors();

    // Swagger Setup
    const config = new DocumentBuilder()
        .setTitle('URL Shortener API')
        .setDescription('Professional URL Shortener API description')
        .setVersion('1.0')
        .addTag('urls')
        .addBearerAuth()
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);

    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
