-- CreateTable
CREATE TABLE "public"."users" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "Infinity Code" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "last_login" TIMESTAMP(3),
    "login_count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."employees" (
    "id" SERIAL NOT NULL,
    "SR." TEXT,
    "Client Name" TEXT,
    "Client Code" INTEGER,
    "Infinity Code" INTEGER,
    "Arabic Name" TEXT,
    "ID Region" TEXT,
    "Employee Type" TEXT,
    "Location" TEXT,
    "National ID" TEXT,
    "DOB" TIMESTAMP(3),
    "Age" INTEGER,
    "Gender" TEXT,
    "Phone number" TEXT,
    "Emergency Phone Number" TEXT,
    "Hiring Date" TIMESTAMP(3),
    "Resigned Date" TIMESTAMP(3),
    "Resign Reasons" TEXT,
    "Be-Regular Date" TIMESTAMP(3),
    "To Be Regular Or Not" BOOLEAN,
    "working age(year)" INTEGER,
    "working age(month)" INTEGER,
    "Period  for being regular" TEXT,
    "labor mode" TEXT,
    "Contract Company" TEXT,
    "Contract Date" TIMESTAMP(3),
    "Term of contract" TEXT,
    "Contract Expiration" TIMESTAMP(3),
    "beginning date for the insured" TIMESTAMP(3),
    "Insurance Status" TEXT,
    "months for insurance" INTEGER,
    "Insurance Number" TEXT,
    "Insurance Salary" DOUBLE PRECISION,
    "Email" TEXT,
    "Address" TEXT,
    "City" TEXT,
    "Country" TEXT,
    "Religion" TEXT,
    "Marital Status" TEXT,
    "Nationality" TEXT,
    "Graduate institutions and universities" TEXT,
    "Major" TEXT,
    "Graduation year" INTEGER,
    "ID Copy" BOOLEAN,
    "original copy of Graduation certificate" BOOLEAN,
    "Original and copy of birth certificate" BOOLEAN,
    "Original military service certificate" BOOLEAN,
    "Original labor letter" BOOLEAN,
    "No crime certificate" BOOLEAN,
    "6 Photos" INTEGER,
    "uniform size" TEXT,
    "original copy of Form No.6" BOOLEAN,
    "Medical Check Form111" BOOLEAN,
    "Did Medical Check or Not" BOOLEAN,
    "Original copy of medical examination report" BOOLEAN,
    "Copy of lawyer's certificate" BOOLEAN,
    "Copy of driver's license" BOOLEAN,
    "Copy of Test engineer's certificate" BOOLEAN,
    "Copy of accountant certificate" BOOLEAN,
    "Militry Status" TEXT,
    "Health Certificate For Office Boys" BOOLEAN,
    "Health Certificate Expiry Date" TIMESTAMP(3),
    "Health Certificate Still Available or not" BOOLEAN,
    "Drive license Degree" TEXT,
    "Driving License Expiry date" TIMESTAMP(3),
    "Drive.License Still Available" BOOLEAN,
    "Date of last contract" TIMESTAMP(3),
    "Term of last contract" TEXT,
    "Expiration of last contract" TIMESTAMP(3),
    "Medical Insurance Stage" TEXT,
    "Delivered" BOOLEAN,
    "Medical Number" TEXT,
    "Net Salary" DOUBLE PRECISION,
    "created_at" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "employees_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."AccessControllerEvent" (
    "id" SERIAL NOT NULL,
    "ipAddress" TEXT NOT NULL,
    "portNo" INTEGER NOT NULL,
    "protocol" TEXT NOT NULL,
    "macAddress" TEXT NOT NULL,
    "channelID" INTEGER NOT NULL,
    "dateTime" TIMESTAMP(3) NOT NULL,
    "activePostCount" INTEGER NOT NULL,
    "eventType" TEXT NOT NULL,
    "eventState" TEXT NOT NULL,
    "eventDescription" TEXT NOT NULL,
    "deviceName" TEXT NOT NULL,
    "majorEventType" INTEGER NOT NULL,
    "subEventType" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "cardReaderKind" INTEGER NOT NULL,
    "cardReaderNo" INTEGER NOT NULL,
    "verifyNo" INTEGER NOT NULL,
    "employeeNoString" INTEGER NOT NULL,
    "serialNo" INTEGER NOT NULL,
    "userType" TEXT NOT NULL,
    "currentVerifyMode" TEXT NOT NULL,
    "frontSerialNo" INTEGER NOT NULL,
    "attendanceStatus" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "statusValue" INTEGER NOT NULL,
    "mask" TEXT NOT NULL,
    "purePwdVerifyEnable" BOOLEAN NOT NULL,

    CONSTRAINT "AccessControllerEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "public"."users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_Infinity Code_key" ON "public"."users"("Infinity Code");

-- CreateIndex
CREATE UNIQUE INDEX "employees_Infinity Code_key" ON "public"."employees"("Infinity Code");

-- CreateIndex
CREATE UNIQUE INDEX "employees_Email_key" ON "public"."employees"("Email");

-- CreateIndex
CREATE UNIQUE INDEX "AccessControllerEvent_employeeNoString_key" ON "public"."AccessControllerEvent"("employeeNoString");

-- AddForeignKey
ALTER TABLE "public"."users" ADD CONSTRAINT "users_Infinity Code_fkey" FOREIGN KEY ("Infinity Code") REFERENCES "public"."employees"("Infinity Code") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."AccessControllerEvent" ADD CONSTRAINT "AccessControllerEvent_employeeNoString_fkey" FOREIGN KEY ("employeeNoString") REFERENCES "public"."users"("Infinity Code") ON DELETE RESTRICT ON UPDATE CASCADE;
