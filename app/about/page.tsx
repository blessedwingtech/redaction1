'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PenTool, Users, Shield, Award } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: PenTool,
      title: 'Rédaction indépendante',
      description: 'Une plateforme dédiée aux journalistes et créateurs de contenu indépendants.'
    },
    {
      icon: Users,
      title: 'Communauté active',
      description: 'Rejoignez une communauté de professionnels passionnés par l\'information de qualité.'
    },
    {
      icon: Shield,
      title: 'Vérification des faits',
      description: 'Nos articles sont vérifiés pour garantir leur exactitude et leur fiabilité.'
    },
    {
      icon: Award,
      title: 'Reconnaissance',
      description: 'Mettez en valeur votre travail et développez votre crédibilité.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-12">
      <div className="container-custom">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-playfair">
            À propos de <span className="gradient-text">Rédaction Pro</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Nous croyons en une information de qualité, accessible à tous, 
            produite par des journalistes indépendants passionnés.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 text-center"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center p-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Prêt à rejoindre l'aventure ?
          </h2>
          <p className="text-blue-100 mb-6">
            Commencez à écrire et partagez votre vision du monde.
          </p>
          <Link
            href="/register"
            className="inline-block px-6 py-3 bg-white text-blue-600 rounded-xl font-medium hover:shadow-lg transition-all transform hover:scale-105"
          >
            Créer un compte
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
