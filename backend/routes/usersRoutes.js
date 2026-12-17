const express = require("express");
const PanelShopDB = require("./../db/PanelShopDB");

const usersRouter = express.Router();

usersRouter.get("/all", (req, res) => {
  let selectAllUsersQuery = `SELECT * FROM users`;
  PanelShopDB.query(selectAllUsersQuery, (err, result) => {
    if (err) {
      console.log("have an error for get all users",err);
      
    } else {
      res.send(result);
    }
  });
});

usersRouter.delete("/delete/:userID", (req, res) => {
  let userID = req.params.userID;
  let deleteUserQuery = `DELETE FROM users WHERE id = ${userID}`;
  PanelShopDB.query(deleteUserQuery, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
});

usersRouter.put("/update/:userID", (req, res) => {
  let userID = req.params.userID;
  let body = req.body;
  let editUserQuery = `UPDATE Users SET firstname="${body.firstname}", lastname="${body.lastname}", username="${body.username}", password="${body.password}", phone=${body.phone}, city="${body.city}", email="${body.email}", address="${body.address}" ,score=${body.score}, buy=${body.buy} WHERE id = ${userID}`;
  PanelShopDB.query(editUserQuery, (err, result) => {
    if (err) {
      console.log("have an error for update user",err);
      
    } else {
      res.send(result);
    }
  });
});

module.exports = usersRouter;