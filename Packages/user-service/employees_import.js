// importEmployees.js
const xlsx = require("xlsx");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// Excel → Prisma mapping
const excelToPrismaMap = {
  "SR._1": "sr",
  "Client Name": "clientName",
  "Client Code": "clientCode",
  "Infinity Code": "infinityCode",
  "Arabic Name": "arabicName",
  "ID Region": "idRegion",
  "Employee Type": "employeeType",
  "Location": "location",
  "National ID": "nationalId",
  "DOB": "dob",
  "Age": "age",
  "Gender": "gender",
  "Phone number": "phoneNumber",
  "Emergency Phone Number": "emergencyPhoneNumber",
  "Hiring Date": "hiringDate",
  "Resigned Date": "resignedDate",
  "Resign Reasons": "resignReasons",
  "Be-Regular Date": "beRegularDate",
  "To Be Regular Or Not": "toBeRegular",
  "working age(year)": "workingAgeYears",
  "working age(month)": "workingAgeMonths",
  "Period for being regular": "periodForBeingRegular",
  "labor mode": "laborMode",
  "Contract Company": "contractCompany",
  "Contract Date": "contractDate",
  "Term of contract": "termOfContract",
  "Contract Expiration": "contractExpiration",
  "beginning date for the insured": "insuredBeginningDate",
  "Insurance Status": "insuranceStatus",
  "months for insurance": "monthsForInsurance",
  "Insurance Number": "insuranceNumber",
  "Insurance Salary": "insuranceSalary",
  "Email": "email",
  "Address": "address",
  "City": "city",
  "Country": "country",
  "Religion": "religion",
  "Marital Status": "maritalStatus",
  "Nationality": "nationality",
  "Graduate institutions and universities": "graduateInstitution",
  "Major": "major",
  "Graduation year": "graduationYear",
  "ID Copy": "idCopy",
  "original copy of Graduation certificate": "gradCertificateOriginal",
  "Original and copy of birth certificate": "birthCertificateCopy",
  "Original military service certificate": "militaryServiceCertificate",
  "Original labor letter": "laborLetterOriginal",
  "No crime certificate": "noCrimeCertificate",
  "6 Photos": "photosCount",
  "uniform size": "uniformSize",
  "original copy of Form No.6": "formNo6Original",
  "Medical Check Form111": "medicalCheckForm111",
  "Did Medical Check or Not": "didMedicalCheck",
  "Original copy of medical examination report": "medicalReportOriginal",
  "Copy of lawyer's certificate": "lawyerCertificateCopy",
  "Copy of driver's license": "driversLicenseCopy",
  "Copy of Test engineer's certificate": "testEngineerCertificate",
  "Copy of accountant certificate": "accountantCertificate",
  "Militry Status": "militaryStatus",
  "Health Certificate For Office Boys": "healthCertificateOB",
  "Health Certificate Expiry Date": "healthCertExpiryDate",
  "Health Certificate Still Available or not": "healthCertStillValid",
  "Drive license Degree": "drivingLicenseDegree",
  "Driving License Expiry date": "drivingLicenseExpiry",
  "Drive.License Still Available": "drivingLicenseStillValid",
  "Date of last contract": "lastContractDate",
  "Term of last contract": "lastContractTerm",
  "Expiration of last contract": "lastContractExpiration",
  "Medical Insurance Stage": "medicalInsuranceStage",
  "Delivered": "delivered",
  "Medical Number": "medicalNumber",
  "Net Salary": "netSalary",
  "Employee state":"employeeState"
};

// Columns type map from Prisma schema
const prismaTypes = {
  sr: "String",
  clientName: "String",
  clientCode: "Int",
  infinityCode: "Int",
  arabicName: "String",
  idRegion: "String",
  employeeType: "String",
  location: "String",
  nationalId: "String",
  dob: "DateTime",
  age: "Int",
  gender: "String",
  phoneNumber: "String",
  emergencyPhoneNumber: "String",
  hiringDate: "DateTime",
  resignedDate: "DateTime",
  resignReasons: "String",
  beRegularDate: "DateTime",
  toBeRegular: "Boolean",
  workingAgeYears: "Int",
  workingAgeMonths: "Int",
  periodForBeingRegular: "String",
  laborMode: "String",
  contractCompany: "String",
  contractDate: "DateTime",
  termOfContract: "String",
  contractExpiration: "DateTime",
  insuredBeginningDate: "DateTime",
  insuranceStatus: "String",
  monthsForInsurance: "Int",
  insuranceNumber: "String",
  insuranceSalary: "Float",
  email: "String",
  address: "String",
  city: "String",
  country: "String",
  religion: "String",
  maritalStatus: "String",
  nationality: "String",
  graduateInstitution: "String",
  major: "String",
  graduationYear: "Int",
  idCopy: "Boolean",
  gradCertificateOriginal: "Boolean",
  birthCertificateCopy: "Boolean",
  militaryServiceCertificate: "Boolean",
  laborLetterOriginal: "Boolean",
  noCrimeCertificate: "Boolean",
  photosCount: "Int",
  uniformSize: "String",
  formNo6Original: "Boolean",
  medicalCheckForm111: "Boolean",
  didMedicalCheck: "Boolean",
  medicalReportOriginal: "Boolean",
  lawyerCertificateCopy: "Boolean",
  driversLicenseCopy: "Boolean",
  testEngineerCertificate: "Boolean",
  accountantCertificate: "Boolean",
  militaryStatus: "String",
  healthCertificateOB: "Boolean",
  healthCertExpiryDate: "DateTime",
  healthCertStillValid: "Boolean",
  drivingLicenseDegree: "String",
  drivingLicenseExpiry: "DateTime",
  drivingLicenseStillValid: "Boolean",
  lastContractDate: "DateTime",
  lastContractTerm: "String",
  lastContractExpiration: "DateTime",
  medicalInsuranceStage: "String",
  delivered: "Boolean",
  medicalNumber: "String",
  netSalary: "Float",
  employeeState : "String"
};

// Convert Excel serial date to JS Date
function excelDateToJSDate(serial) {
  if (!serial || typeof serial !== "number") return null;
  const utc_days = Math.floor(serial - 25569);
  const utc_value = utc_days * 86400;
  return new Date(utc_value * 1000);
}

// Convert value to correct Prisma type
function convertToPrismaType(field, value) {
  const type = prismaTypes[field];
  if (value === undefined || value === null) return null;
  if (type === "String") return String(value);
  if (type === "Int") return parseInt(value) || 0;
  if (type === "Float") return parseFloat(value) || 0;
  if (type === "Boolean") return Boolean(value);
  if (type === "DateTime") return value instanceof Date ? value : excelDateToJSDate(Number(value));
  return value;
}

async function importEmployeesFromExcel(filePath) {
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json(sheet);

    console.log(`Found ${rows.length} rows in Excel file.`);

    for (const row of rows) {
      let employeeData = {};

      // Map fields
      for (const excelHeader in excelToPrismaMap) {
        const prismaField = excelToPrismaMap[excelHeader];
        employeeData[prismaField] = convertToPrismaType(prismaField, row[excelHeader]);
      }

      // Default required fields
      if (!employeeData.sr) employeeData.sr = "Unknown SR";
      if (!employeeData.clientName) employeeData.clientName = "Unknown Client";
      if (!employeeData.email) employeeData.email = `unknown_${Math.random().toString(36).substr(2,5)}@example.com`;
      if (!employeeData.clientCode) employeeData.clientCode = 0;
      if (!employeeData.infinityCode) employeeData.infinityCode = 0;
      if (!employeeData.idRegion) employeeData.idRegion = "Unknown Region";
      if (!employeeData.nationalId) employeeData.nationalId = "0";

      try {
        await prisma.employee.create({ data: employeeData });
        console.log(`✅ Added employee: ${employeeData.arabicName || employeeData.email}`);
      } catch (err) {
        console.error("❌ Failed to add employee:", err.message);
      }
    }

    console.log("✅ Employee import finished!");
  } catch (error) {
    console.error("Error reading Excel:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run
importEmployeesFromExcel("./Draft of Database Header(1).xlsx");