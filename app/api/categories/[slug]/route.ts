import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    // Pour l'instant, retourner tous les articles
    // Plus tard, vous pourrez filtrer par catégorie
    const articles = await prisma.article.findMany({
      where: { status: 'PUBLISHED',
        category: slug
       },
      include: { author: { select: { name: true } } },
      orderBy: { publishedAt: 'desc' }
    });

    return NextResponse.json(articles);
  } catch (error) {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 });
  }
}
   