-- CreateTable
CREATE TABLE "tbl_post" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "authorName" TEXT NOT NULL,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "tbl_comment" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "content" TEXT NOT NULL,
    "authorName" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "postId" INTEGER NOT NULL,
    CONSTRAINT "tbl_comment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "tbl_post" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "tbl_post_createdAt_idx" ON "tbl_post"("createdAt");

-- CreateIndex
CREATE INDEX "tbl_post_authorName_idx" ON "tbl_post"("authorName");

-- CreateIndex
CREATE INDEX "tbl_comment_postId_idx" ON "tbl_comment"("postId");

-- CreateIndex
CREATE INDEX "tbl_comment_createdAt_idx" ON "tbl_comment"("createdAt");
