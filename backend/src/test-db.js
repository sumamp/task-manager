const mysql = require("mysql2/promise");

(async () => {
  try {
    const conn = await mysql.createConnection({
      host: "127.0.0.1",
      user: "root",
      password: "123@#Mysql",
      port: 3306
    });
    console.log("CONNECTED!");
    await conn.end();
  } catch (err) {
    console.log("ERROR:", err);
  }
})();
