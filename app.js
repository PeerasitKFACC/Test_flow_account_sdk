require('dotenv').config()
const express = require('express');
const app = express();
const port = process.env.PORT || 3001;
const flowAccountOpenApi = require('@flowaccount/openapi-sdk')
const {SimpleDocument} = require("@flowaccount/openapi-sdk");


const client = process.env.CLIENT_ID;
const secret = process.env.CLIENT_SECRET;

app.use(express.json());

app.post('/', (req, res) => {
    console.log( "request :", req.body)

    const api = new flowAccountOpenApi.AuthenticationApi()
    const contentType = "'application/x-www-form-urlencoded'"; // {String}
    const grantType = "client_credentials" // {String}
    const scope = "flowaccount-api1" // {String}

     api.tokenPost(
        contentType,
        grantType,
        scope,
        client,
        secret,
    ).then(response => {
        console.log( "response :", response.body)
        res.json(response.body)
     }).catch(error => {
         console.log( "error:", error)
         res.json(error)
     })
})

app.post('/cashInvoices',(req, res) => {
    const api = new flowAccountOpenApi.CashInvoiceApi()
    const document = new SimpleDocument()
    document.items = []
    // api.cashInvoicesPost()
})

app.listen(port, () => {
    console.log(`server start is on port: ${port}`)
})