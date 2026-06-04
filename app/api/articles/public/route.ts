import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get('slug');

    // Si un slug est fourni, retourner l'article spécifique
    if (slug) {
      const article = await prisma.article.findFirst({
        where: { 
          slug, 
          status: 'PUBLISHED' 
        },
        include: { 
          author: { 
            select: { name: true, id: true } 
          } 
        }
      });
      
      if (!article) {
        return NextResponse.json({ error: 'Article non trouvé' }, { status: 404 });
      }
      
      return NextResponse.json(article);
    }

    // Sinon, retourner la liste des articles
    const articles = await prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      include: { author: { select: { name: true, id: true } } },
      orderBy: { publishedAt: 'desc' },
      take: 9
    });
    
    return NextResponse.json(articles);
  } catch (error) {
    console.error('Erreur:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
