/*
  Warnings:

  - A unique constraint covering the columns `[employeeNoString,dateTime]` on the table `AccessControllerEvent` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "AccessControllerEvent_employeeNoString_dateTime_key" ON "public"."AccessControllerEvent"("employeeNoString", "dateTime");
