-- CreateEnum
CREATE TYPE "RiskLevel" AS ENUM ('NIZKE', 'STREDNE', 'VYSOKE');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'PAID', 'EXPIRED');

-- CreateEnum
CREATE TYPE "Product" AS ENUM ('ASSESSMENT', 'BUNDLE', 'CONTRACT_ADDON');

-- CreateTable
CREATE TABLE "assessments" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "step1Answers" JSONB,
    "preliminaryScore" INTEGER,
    "preliminaryRisk" "RiskLevel",
    "highAnswerCount" INTEGER,
    "contextTexts" JSONB,
    "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "stripeSessionId" TEXT,
    "stripePaymentId" TEXT,
    "product" "Product",
    "reportToken" TEXT,
    "reportContent" TEXT,
    "reportGeneratedAt" TIMESTAMP(3),
    "contractReviewContent" TEXT,
    "contractReviewAt" TIMESTAMP(3),
    "email" TEXT,
    "emailSent" BOOLEAN NOT NULL DEFAULT false,
    "expiresAt" TIMESTAMP(3),
    "sourceUtm" TEXT,
    "userAgent" TEXT,
    "ipHash" TEXT,

    CONSTRAINT "assessments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "analytics_events" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sessionId" TEXT,
    "event" TEXT NOT NULL,
    "metadata" JSONB,
    "assessmentId" TEXT,

    CONSTRAINT "analytics_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "assessments_stripeSessionId_key" ON "assessments"("stripeSessionId");

-- CreateIndex
CREATE UNIQUE INDEX "assessments_reportToken_key" ON "assessments"("reportToken");

-- AddForeignKey
ALTER TABLE "analytics_events" ADD CONSTRAINT "analytics_events_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "assessments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
