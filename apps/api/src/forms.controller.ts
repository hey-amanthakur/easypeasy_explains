import { BadRequestException, Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  NewsletterSchema,
  PartnerInquirySchema,
  SuggestTopicSchema,
} from '@easypeasy/shared';
import { PrismaService } from './prisma.service';
import { AdminGuard } from './admin.guard';

@Controller('forms')
export class FormsController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('partner')
  async partner(@Body() body: unknown) {
    const parsed = PartnerInquirySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message ?? 'Invalid inquiry');
    }
    await this.prisma.partnerInquiry.create({ data: parsed.data });
    return { ok: true, message: 'Partnership inquiry received!' };
  }

  @Post('suggest')
  async suggest(@Body() body: unknown) {
    const parsed = SuggestTopicSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message ?? 'Invalid suggestion');
    }
    await this.prisma.topicSuggestion.create({ data: parsed.data });
    return { ok: true, message: 'Topic suggestion received!' };
  }

  @Post('newsletter')
  async newsletter(@Body() body: unknown) {
    const parsed = NewsletterSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message ?? 'Invalid email');
    }
    const email = parsed.data.email.trim().toLowerCase();
    await this.prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    });
    return { ok: true, message: 'Subscribed! One analogy a week.' };
  }

  @UseGuards(AdminGuard)
  @Get('submissions')
  async submissions() {
    const [partner, suggest, newsletter] = await Promise.all([
      this.prisma.partnerInquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
      this.prisma.topicSuggestion.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
      this.prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
    ]);
    return { partner, suggest, newsletter };
  }
}
