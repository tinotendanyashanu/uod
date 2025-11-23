-- Replace single acknowledgedAt column with per-user audit table
ALTER TABLE "ProjectUpdate"
DROP COLUMN IF EXISTS "acknowledgedAt";

CREATE TABLE IF NOT EXISTS "ProjectUpdateAcknowledgement" (
  "id" TEXT NOT NULL,
  "updateId" TEXT NOT NULL,
  "userEmail" TEXT NOT NULL,
  "acknowledgedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ProjectUpdateAcknowledgement_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "ProjectUpdateAcknowledgement_updateId_fkey" FOREIGN KEY ("updateId") REFERENCES "ProjectUpdate"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS "ProjectUpdateAcknowledgement_updateId_userEmail_key"
ON "ProjectUpdateAcknowledgement" ("updateId", "userEmail");
