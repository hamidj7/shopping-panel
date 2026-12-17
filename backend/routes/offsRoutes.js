const express = require("express");
const PanelShopDB = require("./../db/PanelShopDB");

const offsRouter = express.Router();

// routes

offsRouter.get('/all', (req, res) => {
    let selectAllOffsQuery = `SELECT Offs.id, Offs.code, Offs.date, Offs.isActive, Offs.percent, Admins.firstname as adminID, Products.title as productID FROM Offs INNER JOIN Admins ON Admins.id = Offs.adminID INNER JOIN Products ON Products.id = Offs.productID`

    PanelShopDB.query(selectAllOffsQuery, (err, result) => {
        if (err) {
            res.send(null)
        } else {
            res.send(result)
        }
    })
})

offsRouter.delete('/delete/:offID', (req, res) => {
    let offID = req.params.offID
    let deleteOffQuery = `DELETE FROM Offs WHERE id = ${offID}`

    PanelShopDB.query(deleteOffQuery, (err, result) => {
        if (err) {
            res.send(null)
        } else {
            res.send(result)
        }
    })
})

offsRouter.put('/active-off/:offID/:isActive', (req, res) => {
    let offID = req.params.offID
    let isActive = req.params.isActive
    let activeOffQuery = `UPDATE Offs SET isActive=${isActive} WHERE id = ${offID}`

    PanelShopDB.query(activeOffQuery, (err, result) => {
        if (err) {
            res.send(null)
        } else {
            res.send(result)
        }
    })
})

module.exports = offsRouter;
