const cron = require("node-cron");

const generateMonthlyRents =
require("../utils/generateMonthlyRent");


// ===================================
// RUN ON 1ST DAY OF EVERY MONTH
// ===================================

cron.schedule(

  "0 0 1 * *",

  async () => {

    console.log(
      "Running Monthly Rent Cron..."
    );

    await generateMonthlyRents();
  }
);

module.exports = cron;