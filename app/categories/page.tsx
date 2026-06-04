'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Newspaper, 
  Briefcase, 
  Cpu, 
  Heart, 
  Globe, 
  Lightbulb,
  TrendingUp,
  Star,
  BookOpen
} from 'lucide-react';

// Catégories avec leurs métadonnées
const categories = [
  {
    id: 1,
    name: 'Actualités',
    slug: 'actualites',
    icon: Newspaper,
    description: 'Toute l\'actualité nationale et internationale',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
  },
  {
    id: 2,
    name: 'Économie',
    slug: 'economie',
    icon: Briefcase,
    description: 'Marchés, entreprises et tendances économiques',
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
  {
    id: 3,
    name: 'Technologie',
    slug: 'technologie',
    icon: Cpu,
    description: 'Innovations, IA et nouvelles technologies',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
  },
  {
    id: 4,
    name: 'Santé',
    slug: 'sante',
    icon: Heart,
    description: 'Bien-être, médecine et avancées scientifiques',
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
  },
  {
    id: 5,
    name: 'International',
    slug: 'international',
    icon: Globe,
    description: 'Monde, diplomatie et géopolitique',
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
  },
  {
    id: 6,
    name: 'Science',
    slug: 'science',
    icon: Lightbulb,
    description: 'Découvertes, espace et recherche',
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
  },
  {
    id: 7,
    name: 'Culture',
    slug: 'culture',
    icon: BookOpen,
    description: 'Art, littérature et divertissement',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50 dark:bg-pink-950/30',
  },
  {
    id: 8,
    name: 'Tendances',
    slug: 'tendances',
    icon: TrendingUp,
    description: 'Mode, lifestyle et tendances actuelles',
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50 dark:bg-violet-950/30',
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};

export default function CategoriesPage() {
  const [articleCounts, setArticleCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Récupérer les vrais comptes d'articles depuis l'API
    const fetchCounts = async () => {
      const counts: Record<string, number> = {};
      
      // Récupérer les comptes pour chaque catégorie
      for (const category of categories) {
        try {
          const response = await fetch(`/api/categories/${category.slug}/count`);
          const data = await response.json();
          counts[category.slug] = data.count || 0;
        } catch (error) {
          console.error(`Erreur pour ${category.slug}:`, error);
          counts[category.slug] = 0;
        }
      }
      
      setArticleCounts(counts);
      setLoading(false);
    };
    
    fetchCounts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden mb-12">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 font-playfair">
              <span className="gradient-text">Catégories</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Explorez nos articles par thématique et trouvez l'inspiration
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container-custom">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const articleCount = articleCounts[category.slug] || 0;
            
            return (
              <motion.div
                key={category.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <Link href={`/categories/${category.slug}`}>
                  <div className={`${category.bgColor} rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all duration-300 group cursor-pointer`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} shadow-lg`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          {loading ? '...' : articleCount}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          articles
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white transition-all">
                      {category.name}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                      {category.description}
                    </p>
                    
                    <div className="flex items-center text-sm font-medium text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">
                      <span>Explorer</span>
                      <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-800 dark:to-indigo-800 text-white"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Une catégorie manquante ?</h3>
              <p className="text-blue-100">Proposez une nouvelle catégorie à notre équipe</p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 bg-white text-blue-600 rounded-xl font-medium hover:shadow-lg transition-all transform hover:scale-105"
            >
              Suggérer une catégorie
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}