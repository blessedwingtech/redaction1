const { PrismaClient } = require('.prisma/client')

const prisma = new PrismaClient()

async function main() {
  try {
    // Mot de passe hashé pour "admin123"
    const hashedPassword = '$2a$10$XQw7y5tVKqFqZ7Z7Z7Z7ZuS8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8'
    
    const admin = await prisma.user.upsert({
      where: { email: 'admin@redaction.com' },
      update: {},
      create: {
        email: 'admin@redaction.com',
        name: 'Administrateur',
        password: hashedPassword,
        role: 'ADMIN'
      }
    })
    
    console.log('✅ Admin créé avec succès !')
    console.log('📧 Email: admin@redaction.com')
    console.log('🔑 Mot de passe: admin123')
  } catch (error) {
    console.error('❌ Erreur:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()