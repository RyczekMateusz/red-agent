-- CreateEnum
CREATE TYPE "ItemKind" AS ENUM ('WEAPON', 'ARMOR', 'CYBERWARE', 'AMMO', 'GEAR');

-- CreateEnum
CREATE TYPE "ItemQuality" AS ENUM ('POOR', 'STANDARD', 'EXCELLENT');

-- CreateEnum
CREATE TYPE "CyberwareSlot" AS ENUM ('NEURAL', 'EYE', 'AUDIO', 'ARM', 'LEG', 'INTERNAL', 'EXTERNAL', 'FASHION', 'BORG');

-- CreateEnum
CREATE TYPE "InstallSite" AS ENUM ('MALL', 'CLINIC', 'HOSPITAL');

-- CreateTable
CREATE TABLE "Item" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "kind" "ItemKind" NOT NULL,
    "price" INTEGER NOT NULL,
    "effect" TEXT,
    "description" TEXT,
    "source" TEXT,
    "imagePath" TEXT,
    "damage" TEXT,
    "rateOfFire" INTEGER,
    "magazineSize" INTEGER,
    "hands" INTEGER,
    "concealable" BOOLEAN,
    "melee" BOOLEAN,
    "quality" "ItemQuality",
    "skill" TEXT,
    "headArmor" INTEGER,
    "bodyArmor" INTEGER,
    "armorPenalty" INTEGER,
    "slot" "CyberwareSlot",
    "installSite" "InstallSite",
    "humanityLoss" TEXT,

    CONSTRAINT "Item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OwnedItem" (
    "id" SERIAL NOT NULL,
    "ammo" INTEGER,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "equipped" BOOLEAN NOT NULL DEFAULT false,
    "note" TEXT,
    "characterId" INTEGER NOT NULL,
    "itemId" INTEGER NOT NULL,

    CONSTRAINT "OwnedItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Item_name_key" ON "Item"("name");

-- AddForeignKey
ALTER TABLE "OwnedItem" ADD CONSTRAINT "OwnedItem_characterId_fkey" FOREIGN KEY ("characterId") REFERENCES "Character"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OwnedItem" ADD CONSTRAINT "OwnedItem_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
