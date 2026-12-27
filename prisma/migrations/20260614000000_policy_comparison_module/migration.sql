ALTER TABLE "InsurancePlan"
ADD COLUMN "insuranceType" TEXT,
ADD COLUMN "sumInsured" INTEGER,
ADD COLUMN "minPremium" INTEGER,
ADD COLUMN "maxPremium" INTEGER,
ADD COLUMN "waitingPeriod" TEXT,
ADD COLUMN "copay" TEXT,
ADD COLUMN "roomRent" TEXT,
ADD COLUMN "bonus" TEXT,
ADD COLUMN "networkHospitalNote" TEXT,
ADD COLUMN "premiumBands" JSONB,
ADD COLUMN "recommended" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "Lead"
ADD COLUMN "city" TEXT,
ADD COLUMN "age" INTEGER,
ADD COLUMN "gender" TEXT,
ADD COLUMN "familyMembers" INTEGER,
ADD COLUMN "sumInsured" INTEGER,
ADD COLUMN "existingDisease" TEXT,
ADD COLUMN "budget" INTEGER,
ADD COLUMN "selectedPlanId" TEXT;

CREATE INDEX "InsurancePlan_insuranceType_idx" ON "InsurancePlan"("insuranceType");
CREATE INDEX "InsurancePlan_sumInsured_idx" ON "InsurancePlan"("sumInsured");
CREATE INDEX "InsurancePlan_recommended_idx" ON "InsurancePlan"("recommended");
CREATE INDEX "Lead_insuranceType_idx" ON "Lead"("insuranceType");
CREATE INDEX "Lead_city_idx" ON "Lead"("city");
CREATE INDEX "Lead_createdAt_idx" ON "Lead"("createdAt");
