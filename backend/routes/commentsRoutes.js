const express = require('express');
const PanelShoDB = require('./../db/PanelShopDB');

const commentsRouter = express.Router();
commentsRouter.get('/all', (req, res) => {
 let selectAllCommentsQuery = `SELECT Comments.id, Comments.isAccept , Comments.body, Comments.date, Comments.hour, Users.firsname
   as userID, Products.title as productID FROM Comments 
   INNER JOIN Users ON Users.id = Comments.userID INNER JOIN Products ON Products.id = Comments.productID`;

   PanelShoDB.query(selectAllCommentsQuery,(err,result)=>{
    if (err) {
        res.status(500).send(err);
    }else{
        res.status(200).send(result);
    }
   })
})

commentsRouter.delete('/delete/:commentID',(req,res)=>{
    let commentID = req.params.commentID;
    let deleteCommentQuery = `DELETE FROM comments WHERE id = ${commentID}`;
    PanelShoDB.query(deleteCommentQuery,(err,result)=>{
        if (err) {
            console.log("have an error for delete comment",err);
            res.send(null);
            
        }else{
            res.send(result);
        }
    })
})

commentsRouter.put('/update/:commentID',(req,res)=>{
    let commentID = req.params.commentID;
    let updateCommentQuery = `UPDATE comments SET body=${req.body.body} WHERE ID =${commentID}`
    PanelShoDB.query(updateCommentQuery,(err,result)=>{
        if (err) {
            res.status(500).send(err);
        }else{
            res.status(200).send(result);
        }
    })
})

module.exports = commentsRouter;