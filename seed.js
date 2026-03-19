import fs from "fs";

const columns = ["backlog", "inProgress", "review", "done"];
const priorities = ["low", "medium", "high"];

const tasks = [];
let idCounter = 1;

for (const column of columns) {
  for (let i = 0; i < 100; i++) {
    tasks.push({
      id: idCounter,
      title: `Auto-generated Task ${idCounter}`,
      description: `This is task ${idCounter} in the ${column} column. Created for testing infinite scroll.`,
      column: column,
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      position: (i + 1) * 1000,
    });
    idCounter++;
  }
}

const db = { tasks };

fs.writeFileSync("db.json", JSON.stringify(db, null, 2));
console.log("Successfully seeded db.json with 400 tasks.");
