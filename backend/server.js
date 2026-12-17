const express = require('express');
const cors = require('cors');
const bodyParse = require('body-parser')

const commentsRouter = require('./routes/commentsRoutes')
const productsRouter = require('./routes/productsRoutes')
const usersRouter = require('./routes/usersRoutes')
const offsRouter = require('./routes/offsRoutes')
const ordersRouter = require('./routes/ordersRoutes')

const app = express();
app.use(cors());
app.use(bodyParse.json());  

app.use('/api/products', productsRouter)
app.use('/api/comments',commentsRouter)
app.use('/api/users',usersRouter)
app.use('/api/orders',ordersRouter)
app.use('/api/offs',offsRouter)
// app.use('/api/admins')

app.listen(8000,() => console.log('Server is running on port 8000'));