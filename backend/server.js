require('dotenv').config();
console.log("[SERVER] Starting backend server...");
const app = require("./app");
console.log("[SERVER] Importing cron module...");
require("./cron/rentCron");

const PORT = process.env.PORT || 3000;

const connectDB=require('./config/db')
console.log("[SERVER] Connecting to MongoDB...");
connectDB();


app.listen(PORT, () => {
  console.log(`[SERVER] Server running on port ${PORT}`);
});