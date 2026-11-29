// One-off: insert / remove bell fixtures for the notification E2E.
//   node temp-notif-fixture.mjs add <ownerEmail> <customerEmail>
//   node temp-notif-fixture.mjs remove <ownerEmail> <customerEmail>
import { MongoClient, ObjectId } from "mongodb"
import { readFileSync } from "node:fs"

const [mode, ownerEmail, customerEmail] = process.argv.slice(2)
const envLine = readFileSync(".env", "utf8")
  .split(/\r?\n/)
  .find((l) => l.startsWith("BETTER_AUTH_DB_URI="))
const uri = envLine.slice("BETTER_AUTH_DB_URI=".length).split(" #")[0].trim()

const client = new MongoClient(uri)
await client.connect()
const db = client.db("rent-gear")

if (mode === "add") {
  const now = new Date()
  const pendingBooking = await db.collection("bookings").insertOne({
    equipmentId: new ObjectId().toString(),
    equipmentName: "E2E Pending Excavator",
    ownerEmail,
    userEmail: "e2e-renter@example.com",
    startDate: "2026-12-01",
    endDate: "2026-12-05",
    quantity: 1,
    rentalType: "Daily",
    periods: 4,
    pricePerPeriod: 125,
    totalAmount: 500,
    currency: "BDT",
    contactNumber: "01700000000",
    deliveryAddress: "Dhaka",
    notes: "",
    status: "unpaid",
    paymentStatus: "unpaid",
    createdAt: now,
  })
  const confirmedBooking = await db.collection("bookings").insertOne({
    equipmentId: new ObjectId().toString(),
    equipmentName: "E2E Confirmed Generator",
    ownerEmail,
    userEmail: "e2e-renter@example.com",
    startDate: "2026-12-10",
    endDate: "2026-12-12",
    quantity: 1,
    rentalType: "Daily",
    periods: 2,
    pricePerPeriod: 400,
    totalAmount: 800,
    currency: "BDT",
    contactNumber: "01700000000",
    deliveryAddress: "Dhaka",
    notes: "",
    status: "confirmed",
    paymentStatus: "paid",
    paidAt: now,
    createdAt: now,
  })
  const listing = await db.collection("equipments").insertOne({
    name: "E2E Pending Listing",
    category: "construction",
    description: "Temporary listing for the notification bell test.",
    rentalPrice: "150",
    rentalType: "Daily",
    quantity: "1",
    condition: "Excellent",
    location: "Dhaka, Bangladesh",
    imageUrls: ["https://i.ibb.co.com/zVyWVysT/Dry-Vacuum-Cleaner-Machine.jpg"],
    photos: [],
    status: "pending",
    ownerEmail,
    createdAt: now,
  })
  console.log("fixtures:", pendingBooking.insertedId, confirmedBooking.insertedId, listing.insertedId)
} else {
  const b = await db.collection("bookings").deleteMany({ equipmentName: { $in: ["E2E Pending Excavator", "E2E Confirmed Generator"] } })
  const e = await db.collection("equipments").deleteMany({ name: "E2E Pending Listing" })
  console.log(`removed bookings:${b.deletedCount} listings:${e.deletedCount}`)
}

await client.close()
