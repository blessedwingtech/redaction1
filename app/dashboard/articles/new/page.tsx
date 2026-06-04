'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SmartEditor } from '@/components/editor/SmartEditor';
import { SmartBlockLibrary } from '@/components/editor/SmartBlockLibrary';
import { Save, Send, Sprout, Eye, Info, AlertCircle, Tag } from 'lucide-react';
import { SmartBlock } from '@/components/editor/SmartBlockLibrary';

// Liste des catégories disponibles
const CATEGORIES = [
  { value: 'actualites', label: '📰 Actualités', color: 'blue' },
  { value: 'economie', label: '💼 Économie', color: 'emerald' },
  { value: 'technologie', label: '💻 Technologie', color: 'purple' },
  { value: 'sante', label: '❤️ Santé', color: 'red' },
  { value: 'international', label: '🌍 International', color: 'indigo' },
  { value: 'science', label: '🔬 Science', color: 'yellow' },
  { value: 'culture', label: '🎨 Culture', color: 'pink' },
  { value: 'tendances', label: '📈 Tendances', color: 'violet' },
];

export default function NewArticlePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('actualites');
  const [isSaving, setIsSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (title || content) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [title, content]);

  const handlePublish = async (status: 'DRAFT' | 'PUBLISHED' | 'SEED') => {
    if (!title.trim()) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
      return;
    }
    
    setIsSaving(true);
    
    try {
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          excerpt,
          content,
          category,
          status,
          versionTree: JSON.stringify({ versions: [] }),
          multimodalBlocks: JSON.stringify([]),
          contextualFootnotes: JSON.stringify([]),
        }),
      });
      
      if (response.ok) {
        const article = await response.json();
        router.push(`/dashboard/articles/${article.id}`);
      } else {
        alert('Erreur lors de la sauvegarde');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setIsSaving(false);
    }
  };

  const updateWordCount = (text: string) => {
    const words = text.replace(/<[^>]*>/g, '').trim().split(/\s+/);
    setWordCount(words.length === 1 && words[0] === '' ? 0 : words.length);
  };

  // Fonction d'insertion des SmartBlocks
  const insertSmartBlock = (block: SmartBlock) => {
    // Ajoute des balises HTML avec des classes pour le style
    const blockWithBreaks = `<br><div class="smart-block-wrapper">${block.html}</div><br>`;
    
    console.log('📦 Bloc ajouté:', block.name);
    
    const newContent = content + blockWithBreaks;
    setContent(newContent);
    updateWordCount(newContent);
    
    console.log('✅ Contenu mis à jour, longueur:', newContent.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pt-16">
      {/* Barre d'outils supérieure */}
      <div className="sticky top-16 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Nouvel article
              </h1>
              {wordCount > 0 && (
                <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                  <Eye className="h-3 w-3" />
                  <span>{wordCount} mots</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full">
                <Info className="h-3 w-3 text-blue-500" />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Sauvegarde en brouillon
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Contenu principal */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {showWarning && (
          <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-950/30 border-l-4 border-yellow-500 rounded-r-lg flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              Veuillez ajouter un titre avant de publier
            </p>
          </div>
        )}
        
        {/* Zone titre */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Titre de l'article"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold w-full bg-transparent border-0 focus:outline-none focus:ring-0 placeholder:text-gray-300 dark:placeholder:text-gray-700 text-gray-900 dark:text-white p-0"
            autoFocus
          />
          <div className="mt-2 h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
        </div>
        
        {/* Sélecteur de catégorie */}
        <div className="mb-8">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Catégorie
          </label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === cat.value
                    ? `bg-gradient-to-r from-${cat.color}-500 to-${cat.color}-600 text-white shadow-md`
                    : `bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700`
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Chapô */}
        <div className="mb-8">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block">
            Chapô
          </label>
          <textarea
            placeholder="Une brève description de l'article qui apparaîtra dans les aperçus..."
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            className="text-base text-gray-600 dark:text-gray-300 w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none p-4 transition-all"
            rows={3}
          />
        </div>
        
        {/* Éditeur */}
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2 block">
            Contenu
          </label>
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <SmartEditor 
              content={content} 
              onChange={(newContent) => {
                setContent(newContent);
                updateWordCount(newContent);
              }}
            />
          </div>
        </div>
        
        {/* SmartBlocks - UNE SEULE FOIS */}
        <div className="flex justify-end">
          <SmartBlockLibrary onInsertBlock={insertSmartBlock} />
        </div>
      </div>
      
      {/* Barre d'actions fixe */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 shadow-lg">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={() => handlePublish('DRAFT')}
              disabled={isSaving}
              className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium"
            >
              <Save className="h-4 w-4" />
              Sauvegarder
            </button>
            
            <button
              onClick={() => handlePublish('SEED')}
              disabled={isSaving}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all flex items-center justify-center gap-2 font-medium shadow-sm hover:shadow-md"
            >
              <Sprout className="h-4 w-4" />
              Publier en "Graine"
            </button>
            
            <button
              onClick={() => handlePublish('PUBLISHED')}
              disabled={isSaving || !title.trim() || !content.trim()}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
              Publier
            </button>
          </div>
        </div>
      </div>
      
      <div className="h-28" />
    </div>
  );
}