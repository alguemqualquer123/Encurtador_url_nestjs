
import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../core/infrastructure/database/prisma.service';
import { CreateUrlDto } from '../dtos/create-url.dto';
import { nanoid } from 'nanoid';

@Injectable()
export class UrlsService {
    constructor(private prisma: PrismaService) { }

    async shorten(createUrlDto: CreateUrlDto, userId?: string) {
        let { shortCode, originalUrl } = createUrlDto;

        // Check if shortCode is provided and available
        if (shortCode) {
            const existing = await this.prisma.url.findUnique({ where: { shortCode } });
            if (existing) {
                throw new BadRequestException('Short code already in use');
            }
        } else {
            // Generate a unique shortCode
            shortCode = nanoid(6);
            while (await this.prisma.url.findUnique({ where: { shortCode } })) {
                shortCode = nanoid(6);
            }
        }

        return this.prisma.url.create({
            data: {
                originalUrl,
                shortCode,
                userId,
            },
        });
    }

    async getOriginalUrl(shortCode: string) {
        const url = await this.prisma.url.findUnique({
            where: { shortCode },
        });

        if (!url) {
            throw new NotFoundException('URL not found');
        }

        if (!url.isActive) {
            throw new NotFoundException('URL is inactive');
        }

        // Increment click count asynchronously
        // In a real high-scale system, this might go to a queue or Redis first
        await this.prisma.url.update({
            where: { id: url.id },
            data: { clickCount: { increment: 1 } },
        });

        return url.originalUrl;
    }

    async findAll(userId: string) {
        return this.prisma.url.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string, userId: string) {
        const url = await this.prisma.url.findUnique({ where: { id } });
        if (!url) throw new NotFoundException('URL not found');
        if (url.userId !== userId) throw new ForbiddenException('Access denied');
        return url;
    }

    async remove(id: string, userId: string) {
        const url = await this.prisma.url.findUnique({ where: { id } });
        if (!url) throw new NotFoundException('URL not found');
        if (url.userId !== userId) throw new ForbiddenException('Access denied');

        return this.prisma.url.delete({ where: { id } });
    }
}
