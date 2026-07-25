const cron = require("node-cron");

const generateMonthlyRents =
require("../utils/generateMonthlyRent");

console.log("[CRON] Registering monthly rent cron...");

// ===================================
// RUN ON 1ST DAY OF EVERY MONTH
// ===================================

const cronTask = cron.schedule(

  "* * * * *",

  async () => {

    console.log(
      "[CRON] Monthly rent cron trigger fired"
    );

    try {
      await generateMonthlyRents();
    } catch (error) {
      console.error("[CRON] Error running monthly rent cron:", error);
    }
  }
);

console.log("[CRON] Monthly rent cron registered successfully", cronTask ? "task-created" : "task-missing");

module.exports = cron;