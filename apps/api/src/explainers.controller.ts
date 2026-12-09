import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { UpsertExplainerSchema, type ExplainerItem } from '@easypeasy/shared';
import { PrismaService } from './prisma.service';
import {
  ADMIN_COOKIE_NAME,
  AdminGuard,
  getAdminPassword,
  signAdminToken,
  verifyAdminToken,
} from './admin.guard';

function toDto(row: {
  slug: string;
  category: string;
  updatedAt: string;
  videoTitle: string;
  videoSummary: string;
  videoDuration: string;
  featuredVideo: boolean;
  youtubeUrl: string;
  instagramUrl: string;
  question: string;
  tldr: string;
  analogyTitle: string;
  analogyText: string;
  takeawaysJson: string;
  detailsJson: string;
}): ExplainerItem {
  return {
    slug: row.slug,
    category: row.category as ExplainerItem['category'],
    updatedAt: row.updatedAt,
    videoTitle: row.videoTitle,
    videoSummary: row.videoSummary,
    videoDuration: row.videoDuration,
    featuredVideo: row.featuredVideo,
    youtubeUrl: row.youtubeUrl,
    instagramUrl: row.instagramUrl,
    question: row.question,
    tldr: row.tldr,
    analogyTitle: row.analogyTitle,
    analogyText: row.analogyText,
    takeaways: JSON.parse(row.takeawaysJson) as string[],
    details: JSON.parse(row.detailsJson) as string[],
  };
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

async function triggerNetlifyHook() {
  const hook = process.env.NETLIFY_BUILD_HOOK;
  if (!hook) return { triggered: false };
  try {
    const res = await fetch(hook, { method: 'POST' });
    return { triggered: res.ok };
  } catch {
    return { triggered: false };
  }
}

@Controller()
export class ExplainersController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('health')
  async health() {
    const count = await this.prisma.explainer.count();
    return { ok: true, count };
  }

  @Post('auth/login')
  login(@Body() body: { password?: string }, @Res({ passthrough: true }) res: Response) {
    if (!body?.password || body.password !== getAdminPassword()) {
      throw new UnauthorizedException('Incorrect password');
    }
    const token = signAdminToken(`admin:${Date.now()}`);
    res.cookie(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.COOKIE_SECURE === 'true',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return { ok: true };
  }

  @Post('auth/logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(ADMIN_COOKIE_NAME, { path: '/' });
    return { ok: true };
  }

  @Get('auth/me')
  me(@Req() req: Request) {
    return { authenticated: verifyAdminToken(req.cookies?.[ADMIN_COOKIE_NAME]) };
  }

  @Get('explainers')
  async list() {
    const rows = await this.prisma.explainer.findMany({
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }],
    });
    return rows.map(toDto);
  }

  @Get('explainers/:slug')
  async getOne(@Param('slug') slug: string) {
    const row = await this.prisma.explainer.findUnique({ where: { slug } });
    if (!row) throw new NotFoundException('Explainer not found');
    return toDto(row);
  }

  @UseGuards(AdminGuard)
  @Post('explainers')
  async upsert(@Body() body: unknown) {
    const parsed = UpsertExplainerSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message ?? 'Invalid payload');
    }
    const data = parsed.data;
    const slug = data.slug?.trim() || slugify(data.question || data.videoTitle);
    const updatedAt = data.updatedAt || new Date().toISOString().slice(0, 10);

    const saved = await this.prisma.explainer.upsert({
      where: { slug },
      update: {
        category: data.category,
        updatedAt,
        videoTitle: data.videoTitle,
        videoSummary: data.videoSummary,
        videoDuration: data.videoDuration,
        featuredVideo: data.featuredVideo,
        youtubeUrl: data.youtubeUrl,
        instagramUrl: data.instagramUrl,
        question: data.question,
        tldr: data.tldr,
        analogyTitle: data.analogyTitle,
        analogyText: data.analogyText,
        takeawaysJson: JSON.stringify(data.takeaways),
        detailsJson: JSON.stringify(data.details),
      },
      create: {
        slug,
        category: data.category,
        updatedAt,
        videoTitle: data.videoTitle,
        videoSummary: data.videoSummary,
        videoDuration: data.videoDuration,
        featuredVideo: data.featuredVideo,
        youtubeUrl: data.youtubeUrl,
        instagramUrl: data.instagramUrl,
        question: data.question,
        tldr: data.tldr,
        analogyTitle: data.analogyTitle,
        analogyText: data.analogyText,
        takeawaysJson: JSON.stringify(data.takeaways),
        detailsJson: JSON.stringify(data.details),
      },
    });

    const netlify = await triggerNetlifyHook();
    return { ok: true, item: toDto(saved), netlify };
  }

  @UseGuards(AdminGuard)
  @Delete('explainers/:slug')
  async remove(@Param('slug') slug: string) {
    await this.prisma.explainer.delete({ where: { slug } }).catch(() => {
      throw new NotFoundException('Explainer not found');
    });
    const netlify = await triggerNetlifyHook();
    return { ok: true, netlify };
  }

  @UseGuards(AdminGuard)
  @Post('deploy')
  async deploy() {
    return triggerNetlifyHook();
  }
}
