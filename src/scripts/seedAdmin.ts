import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

async function seedAdmin() {
  try {
    console.log("***** Admin Seeding Started....");

    const adminData = {
       
      name: "Admin2 Saheb",
      email: "admin5@admin.com",
      password: "admin1234",
      role: "ADMIN" as const,
      id:"0455555"
    };

    console.log("***** Checking Admin Exist or not");

    const existingUser = await prisma.user.findUnique({
      where: { email: adminData.email }
    });

    if (existingUser) {
      console.log("⚠️ Admin already exists. Skipping...");
      return;
    }

    const signUpAdmin = await fetch(
  "http://localhost:3000/api/auth/sign-up/email",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(adminData)
  }
);

console.log(signUpAdmin)

    console.log("✅ Admin created successfully");
    console.log("******* SUCCESS ******");

  } catch (error) {
    console.error("❌ Admin seeding failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedAdmin();
