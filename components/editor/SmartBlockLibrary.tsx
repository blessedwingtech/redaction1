'use client';

import { useState } from 'react';
import { BarChart3, Map, Timer, Mic, HelpCircle, X } from 'lucide-react';

export interface SmartBlock {
  id: string;
  name: string;
  icon: React.ReactNode;
  html: string;
  description: string;
}

const SMART_BLOCKS: SmartBlock[] = [
  {
    id: 'data-chart',
    name: 'Graphique interactif',
    icon: <BarChart3 className="h-5 w-5" />,
    html: '<div class="smart-block data-chart" data-type="chart"><h3>📊 Graphique des données</h3><div class="chart-container">[Insérez vos données ici]</div></div>',
    description: 'Ajoutez un graphique dynamique',
  },
  {
    id: 'interactive-map',
    name: 'Carte interactive',
    icon: <Map className="h-5 w-5" />,
    html: '<div class="smart-block interactive-map" data-type="map"><h3>🗺️ Carte interactive</h3><div class="map-container">[Carte à configurer]</div></div>',
    description: 'Intégrez une carte cliquable',
  },
  {
    id: 'timeline',
    name: 'Chronologie',
    icon: <Timer className="h-5 w-5" />,
    html: '<div class="smart-block timeline" data-type="timeline"><h3>⏱️ Chronologie</h3><ul class="timeline-list"><li>📅 Événement 1</li><li>📅 Événement 2</li><li>📅 Événement 3</li></ul></div>',
    description: 'Créez une ligne du temps',
  },
  {
    id: 'audio-quote',
    name: 'Citation audio',
    icon: <Mic className="h-5 w-5" />,
    html: '<div class="smart-block audio-quote"><blockquote><p>💬 "Votre citation ici"</p><footer>— Auteur</footer></blockquote><audio controls class="mt-2 w-full"><source src="#" type="audio/mpeg">Votre navigateur ne supporte pas l\'audio</audio></div>',
    description: 'Citation avec enregistrement audio',
  },
  {
    id: 'fact-check',
    name: 'Badge vérification 🔍',
    icon: <HelpCircle className="h-5 w-5" />,
    html: '<div class="fact-check-badge" data-verified="pending"><span class="badge">🔍 Vérification en cours</span><div class="source-info mt-2 text-sm text-gray-600">Source: À ajouter</div></div>',
    description: 'Ajoutez une affirmation vérifiée',
  },
];

interface SmartBlockLibraryProps {
  onInsertBlock: (block: SmartBlock) => void;
}

export function SmartBlockLibrary({ onInsertBlock }: SmartBlockLibraryProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all flex items-center gap-2 shadow-sm"
        type="button"
      >
        <span>➕</span>
        Bibliothèque de SmartBlocks
      </button>

      {isOpen && (
        <div className="absolute bottom-full mb-2 right-0 w-96 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">Bibliothèque de blocs intelligents</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-2 max-h-96 overflow-y-auto">
            {SMART_BLOCKS.map((block) => (
              <button
                key={block.id}
                onClick={() => {
                  onInsertBlock(block);
                  setIsOpen(false);
                }}
                className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-start gap-3"
                type="button"
              >
                <div className="text-purple-500 mt-1">{block.icon}</div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-gray-100">{block.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{block.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

