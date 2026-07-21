import { db } from "./index";
import { persons, type NewPerson } from "./schema";

const rows: NewPerson[] = [
  { id: "ciise", firstName: "Ciise", gender: "M" },
  { id: "ceeleye", firstName: "Ceeleye", gender: "M", fatherId: "ciise" },
  { id: "cali", firstName: "Cali", knownAs: "Walaal Doon", gender: "M", fatherId: "ciise" },
  { id: "holle", firstName: "Holle", gender: "M", fatherId: "ciise" },
  { id: "barkhadle", firstName: "Barkhadle", knownAs: "Hooroone", gender: "M", fatherId: "ciise" },
  { id: "wardiiq", firstName: "Wardiiq", gender: "M", fatherId: "ciise" },
  { id: "wakhroon", firstName: "Wakhroon", knownAs: "Uurweyne", gender: "M", fatherId: "ciise" },
];

async function seed() {
  await db.insert(persons).values(rows).onConflictDoNothing();
  console.log(`Seeded ${rows.length} persons.`);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
