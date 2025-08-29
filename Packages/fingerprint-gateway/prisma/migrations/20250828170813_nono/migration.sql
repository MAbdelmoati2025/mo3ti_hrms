-- DropForeignKey
ALTER TABLE "public"."AccessControllerEvent" DROP CONSTRAINT "AccessControllerEvent_employeeNoString_fkey";

-- DropIndex
DROP INDEX "public"."AccessControllerEvent_employeeNoString_key";
