const mysql = require('mysql2')

const PanelShopDB = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'',
    database:'panel_shop',
       waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = PanelShopDB;