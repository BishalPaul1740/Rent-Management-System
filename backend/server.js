require('dotenv').config();
const app = require("./app");
require("./cron/rentCron");

const PORT = process.env.PORT || 3000;

const connectDB=require('./config/db')
connectDB();


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});