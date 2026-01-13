require("dotenv").config();
const axios = require("axios");

(async () => {
  try {
    const res = await axios.get(`${process.env.WEB_SERVICE_URL}/health`);
    console.log("✅ Wake-up ping success:", res.data.time);
  } catch (err) {
    console.error("❌ Wake-up ping failed");
  }
})();
    