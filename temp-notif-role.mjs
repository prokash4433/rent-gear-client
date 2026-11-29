// One-off: flip the notification E2E test user's role for the admin/customer
// bell checks. Usage: node temp-notif-role.mjs <email> <role>
import { MongoClient } from "mongodb"
import { readFileSync } from "node:fs"

const [email, role] = process.argv.slice(2)
const envLine = readFileSync(".env", "utf8")
  .split(/\r?\n/)
  .find((l) => l.startsWith("BETTER_AUTH_DB_URI="))
const uri = envLine.slice("BETTER_AUTH_DB_URI=".length).split(" #")[0].trim()

const client = new MongoClient(uri)
await client.connect()
const res = await client
  .db("rent-gear")
  .collection("user")
  .updateOne({ email }, { $set: { role, updatedAt: new Date() } })
console.log(`${email} -> ${role} (matched ${res.matchedCount})`)
await client.close()
