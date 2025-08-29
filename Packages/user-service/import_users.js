// importUsers.js
const fs = require("fs");
const csv = require("csv-parser");
const bcrypt = require("bcrypt");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

async function importUsers() {
  try {
    const users = [];

    fs.createReadStream("users_data.csv")
      .pipe(csv())
      .on("data", (row) => {
        // normalize keys to lowercase
        const email = row.Email || row.email;
        const password = row.Password || row.password;
        const role = row.Role || row.role;
        const infinityCode = row["infinity Code"] || row.infinityCode;


         // skip rows with missing required fields      

        if (!email || !password || !role || !infinityCode) {
          console.log("Skipping row, missing fields:", row);
          return;
        }

        users.push({ email: email.trim(), password: password.trim(), role: role.trim(), infinityCode: parseInt(infinityCode)});
      })
      .on("end", async () => {
        console.log(`Found ${users.length} users in CSV file.`);

        for (const user of users) {
          try {
            // hash password
            const hashedPassword = await bcrypt.hash(user.password, SALT_ROUNDS);

            await prisma.user.create({
              data: {
                email: user.email,
                password: hashedPassword,
                role: user.role,
                infinityCode: user.infinityCode,
              },
            });

            console.log(`✅ User created: ${user.email}`);
          } catch (err) {
            console.error(`❌ Error inserting ${user.email}:`, err.message);
          }
        }

        await prisma.$disconnect();
        console.log("✅ Import finished.");
      });
  } catch (error) {
    console.error("Error importing users:", error);
    await prisma.$disconnect();
  }
}

importUsers();