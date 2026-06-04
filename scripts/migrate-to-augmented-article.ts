import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function migrateArticles() {
  console.log('🔄 Migration des articles vers le format augmenté 2026+...');
  
  const articles = await prisma.article.findMany();
  
  for (const article of articles) {
    // Ajouter les nouvelles fonctionnalités aux articles existants
    await prisma.article.update({
      where: { id: article.id },
      data: {
        versionTree: {
          versions: [{
            version: 1,
            content: article.content,
            timestamp: article.createdAt,
            authorId: article.authorId
          }]
        },
        multimodalBlocks: [],
        contextualFootnotes: [],
        trustBadges: [],
        trustScore: calculateTrustScore(article),
      }
    });
    
    console.log(`✅ Article mis à jour: ${article.title}`);
  }
  
  console.log('🎉 Migration terminée!');
}

function calculateTrustScore(article: any): number {
  // Logique simple de score de confiance
  let score = 0.75; // Score de base
  
  // Bonus si publié depuis longtemps
  if (article.publishedAt) {
    const daysPublished = (Date.now() - article.publishedAt.getTime()) / (1000 * 3600 * 24);
    if (daysPublished > 30) score += 0.05;
    if (daysPublished > 365) score += 0.05;
  }
  
  // Plafonner à 0.95 max
  return Math.min(score, 0.95);
}

migrateArticles()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
  