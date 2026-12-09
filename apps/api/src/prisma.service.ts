import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { SEED_EXPLAINERS } from '@easypeasy/shared';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
    const count = await this.explainer.count();
    if (count === 0) {
      for (const item of SEED_EXPLAINERS) {
        await this.explainer.create({
          data: {
            slug: item.slug,
            category: item.category,
            updatedAt: item.updatedAt,
            videoTitle: item.videoTitle,
            videoSummary: item.videoSummary,
            videoDuration: item.videoDuration,
            featuredVideo: item.featuredVideo,
            youtubeUrl: item.youtubeUrl,
            instagramUrl: item.instagramUrl,
            question: item.question,
            tldr: item.tldr,
            analogyTitle: item.analogyTitle,
            analogyText: item.analogyText,
            takeawaysJson: JSON.stringify(item.takeaways),
            detailsJson: JSON.stringify(item.details),
          },
        });
      }
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
