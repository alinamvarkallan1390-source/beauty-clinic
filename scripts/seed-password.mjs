import bcrypt from "bcryptjs";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const dataDir = join(root, "data");

const hash = await bcrypt.hash("Admin@123", 10);

if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });

// Import seed via dynamic path - write users with real hash
const users = [
  {
    id: "u-admin",
    name: "مدیر کلینیک",
    email: "admin@beautyclinic.ir",
    password: hash,
    role: "admin",
    phone: "02191000000",
    createdAt: "2024-01-01T00:00:00.000Z",
  },
];

writeFileSync(join(dataDir, "users.json"), JSON.stringify(users, null, 2));
console.log("Admin password hash written. Login: admin@beautyclinic.ir / Admin@123");
console.log("Hash:", hash);
