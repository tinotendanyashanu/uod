-- Add acknowledgedAt to project updates
ALTER TABLE "ProjectUpdate"
ADD COLUMN IF NOT EXISTS "acknowledgedAt" TIMESTAMP(3);

-- Track document file size metadata
ALTER TABLE "ProjectDocument"
ADD COLUMN IF NOT EXISTS "size" INTEGER;
