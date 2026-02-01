/*
  Warnings:

  - You are about to drop the column `isFeatuured` on the `posts` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "posts" DROP COLUMN "isFeatuured",
ADD COLUMN     "isFeatured" BOOLEAN NOT NULL DEFAULT false;
