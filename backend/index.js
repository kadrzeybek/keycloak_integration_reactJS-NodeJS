import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'

import documents from './routes/documents.js'
import authenticate from './routes/authenticate.js'

dotenv.config()


const PORT = process.env.PORT;
const app = express()
app.use(cors())
app.use(express.json())
app.use('/documents', authenticate, documents)

app.listen(PORT,() =>{
  console.log('Server is running on PORT:',PORT)
})