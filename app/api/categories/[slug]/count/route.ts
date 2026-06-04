// import { NextRequest, NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';

// export async function GET(
//   req: NextRequest,
//   { params }: { params: Promise< { slug: string } > }
// ) {
//   try {
//     const { slug } = await params;
    
//     // ✅ VRAI comptage : compter les articles PUBLIÉS avec cette catégorie
//     const count = await prisma.article.count({
//       where: { 
//         status: 'PUBLISHED',
//         category: slug  // ← Filtre par catégorie réelle
//       }
//     });
    
//     console.log(`📊 Catégorie "${slug}" : ${count} article(s) publié(s)`);
    
//     return NextResponse.json({ count });
//   } catch (error) {
//     console.error('Erreur comptage catégorie:', error);
//     return NextResponse.json({ count: 0 }, { status: 500 });
//   }
// }
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Marquer cette route comme publique (pas d'authentification requise)
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    // Pas de vérification d'auth ici - route publique
    
    const count = await prisma.article.count({
      where: { 
        status: 'PUBLISHED',
        category: slug
      }
    });
    
    return NextResponse.json({ count });
  } catch (error) {
    console.error('Erreur comptage catégorie:', error);
    return NextResponse.json({ count: 0 }, { status: 500 });
  }
}