import admin from "firebase-admin";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
} else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
  const serviceAccount = JSON.parse(
    fs.readFileSync(process.env.FIREBASE_SERVICE_ACCOUNT_PATH)
  );
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
} else {
  console.error("❌ Missing Firebase service account credentials.");
  process.exit(1);
}

export default admin;