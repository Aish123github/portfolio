import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password || password.length < 6) {
  console.error(
    'Usage: node scripts/hash-password.mjs "your-admin-password-min-6-chars"'
  );
  process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
// Base64-encoded so Next.js dotenv-expand does not strip `$` signs in .env.local
const encodedHash = Buffer.from(hash, "utf8").toString("base64");

console.log("\nCopy this line into your .env.local file:\n");
console.log(`ADMIN_PASSWORD_HASH=${encodedHash}\n`);
