const express = require('express')  
const PanelShopDB = require('./../db/PanelShopDB')

const productsRouter = express.Router()

productsRouter.get('/all',(req,res)=>{
let selectAllProductsQuery = `SELECT * FROM products`;
PanelShopDB.query(selectAllProductsQuery,(err,result)=>{
    if(err){
        console.log("have error for get all products")
        console.log(err)
        res.send(null);
    }else{
        console.log("successfully get all products")
        res.send(result)
    }
})
})
productsRouter.delete('/delete/:productID',(req,res)=>{
    let productID = req.params.productID
    let deleteProductQuery = `DELETE FROM products WHERE id = ${productID}`
    PanelShopDB.query(deleteProductQuery,(err,result)=>{
        if(err){
            console.log("have an error for delete product",err)
            res.send(null);
        }else{
            res.send(result)
        }
    })
})
productsRouter.put('/update/:productID',(req,res)=>{
    let productID = req.params.productID
    let body = req.body
    
  let updateProductQuery = `UPDATE products SET title="${body.title}", price=${body.price}, count=${body.count} WHERE id = ${productID}`;
  PanelShopDB.query(updateProductQuery,(err,result)=>{
      if(err){
          console.log("have an error for update product",err)
          res.send(null);
      }else{
          res.send(result)
      }
  })
})

productsRouter.post('/addProduct',(req,res)=>{
    let body = req.body
      let addNewProductQuery = `INSERT INTO products
       (title, price, count, img, popularity, sale, colors,categoryID)
       VALUES 
      ("${body.title}", ${body.price}, ${body.count}, "/img/${body.img}",
       ${body.popularity}, ${body.sale}, ${body.colors},1)`;

PanelShopDB.query(addNewProductQuery,(err,result)=>{
      if(err){
          console.log("have an error for addNew product",err)
          res.send(null);
      }else{
          res.send(result)
      }
})
})


module.exports = productsRouter