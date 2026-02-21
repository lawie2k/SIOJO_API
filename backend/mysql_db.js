const Mysql = require("mysql2");

const Db = Mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "imforsaken1",
    database: "school_db"
});

Db.connect((Err) => {
    if (Err) {
        console.error("MySQL connection failed:", Err);
    } else {
        console.log("Connected to MySQL database");
    }
});

module.exports = Db;