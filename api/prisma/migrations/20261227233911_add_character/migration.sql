-- CreateTable
CREATE TABLE "Character" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(48) NOT NULL,
    "role" TEXT NOT NULL,
    "roleRank" INTEGER NOT NULL,
    "hp" INTEGER NOT NULL,
    "humanity" INTEGER NOT NULL,
    "bodyArmor" INTEGER NOT NULL,
    "maxBodyArmor" INTEGER NOT NULL,
    "headArmor" INTEGER NOT NULL,
    "maxHeadArmor" INTEGER NOT NULL,
    "luck" INTEGER NOT NULL,
    "money" INTEGER NOT NULL DEFAULT 0,
    "maxHumanity" INTEGER NOT NULL,
    "maxHp" INTEGER NOT NULL,
    "maxLuck" INTEGER NOT NULL,

    CONSTRAINT "Character_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Character_name_key" ON "Character"("name");
