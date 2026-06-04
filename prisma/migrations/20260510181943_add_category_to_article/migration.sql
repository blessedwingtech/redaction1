-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Article" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT,
    "content" TEXT NOT NULL,
    "imageUrl" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "versionTree" TEXT,
    "multimodalBlocks" TEXT,
    "contextualFootnotes" TEXT,
    "liveDataBindings" TEXT,
    "collaboratorStream" TEXT,
    "trustBadges" TEXT,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "readingTime" INTEGER,
    "trustScore" REAL NOT NULL DEFAULT 0.75,
    "category" TEXT DEFAULT 'actualites',
    "authorId" TEXT NOT NULL,
    "publishedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Article_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Article" ("authorId", "category", "collaboratorStream", "content", "contextualFootnotes", "createdAt", "excerpt", "id", "imageUrl", "liveDataBindings", "multimodalBlocks", "publishedAt", "readingTime", "slug", "status", "title", "trustBadges", "trustScore", "updatedAt", "versionTree", "viewCount") SELECT "authorId", "category", "collaboratorStream", "content", "contextualFootnotes", "createdAt", "excerpt", "id", "imageUrl", "liveDataBindings", "multimodalBlocks", "publishedAt", "readingTime", "slug", "status", "title", "trustBadges", "trustScore", "updatedAt", "versionTree", "viewCount" FROM "Article";
DROP TABLE "Article";
ALTER TABLE "new_Article" RENAME TO "Article";
CREATE UNIQUE INDEX "Article_slug_key" ON "Article"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
