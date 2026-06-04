import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createTestUser() {
  try {
    const hashedPassword = await bcrypt.hash('test123', 10);
    
    const user = await prisma.user.upsert({
      where: { email: 'test@example.com' },
      update: {},
      create: {
        email: 'test@example.com',
        name: 'Test User',
        password: hashedPassword,
        role: 'ADMIN',
        trustScore: 0.85,
      },
    });
    
    console.log('✅ Utilisateur créé avec succès !');
    console.log('📧 Email:', user.email);
    console.log('🔑 Mot de passe: test123');
    console.log('👤 Rôle:', user.role);
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createTestUser();
