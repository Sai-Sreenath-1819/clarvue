-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "idea" TEXT NOT NULL,
    "industry" TEXT NOT NULL,
    "stage" TEXT NOT NULL,
    "targetCustomer" TEXT NOT NULL,
    "revenueModel" TEXT NOT NULL,
    "competitor" TEXT NOT NULL,
    "unfairAdvantage" TEXT NOT NULL,
    "whyYou" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "harshTruths" TEXT NOT NULL,
    "realOpportunities" TEXT NOT NULL,
    "gtmChannel" TEXT NOT NULL,
    "gtmMessaging" TEXT NOT NULL,
    "gtmPricing" TEXT NOT NULL,
    "gtmBeachhead" TEXT NOT NULL,
    "firstMove" TEXT NOT NULL,
    "clarityScore" INTEGER NOT NULL,
    "verdict" TEXT NOT NULL,
    "scoreMarket" INTEGER NOT NULL,
    "scoreExecution" INTEGER NOT NULL,
    "scoreTiming" INTEGER NOT NULL,
    "scoreDifferentiation" INTEGER NOT NULL,
    "whatToReadNext" TEXT NOT NULL,
    "email" TEXT
);

-- CreateIndex
CREATE UNIQUE INDEX "Report_slug_key" ON "Report"("slug");
