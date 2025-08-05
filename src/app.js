import express from "express";
import dotenv from "dotenv";
import flowAccountOpenApi from "@flowaccount/openapi-sdk";
import { SimpleDocument, SimpleProductItem } from "@flowaccount/openapi-sdk";
import { CashInvoicesService } from "./service/cash-invoices-service.ts";
import { TaxInvoiceService } from "./service/tax-invoices-service.ts";
import { AuthenticateService } from "./service/authenticate-service.js";
import {SimpleDocumentWithPaymentReceiving} from "@flowaccount/openapi-sdk/model/simpleDocumentWithPaymentReceiving.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3001;

const client = process.env.CLIENT_ID;
const secret = process.env.CLIENT_SECRET;

app.use(express.json());

app.post("/", (req, res) => {
  // console.log( "request :", req.body)

  const api = new flowAccountOpenApi.AuthenticationApi();
  const contentType = "'application/x-www-form-urlencoded'"; // {String}
  const grantType = "client_credentials"; // {String}
  const scope = "flowaccount-api"; // {String}

  api
    .tokenPost(contentType, grantType, scope, client, secret)
    .then((response) => {
      console.log("response :", response.body);
      res.json(response.body);
    })
    .catch((error) => {
      console.log("error:", error);
      res.json(error);
    });
});

app.get("/cashInvoices", async (req, res) => {
  const authenticateService = new AuthenticateService();

  const { accessToken } = await authenticateService.getAccessToken();

  const authorization = `Bearer ${accessToken}`;

  console.log(authorization);

  const cashInvoiceService = new CashInvoicesService();
  const responseCreate = await cashInvoiceService.getCashInvoice(
    1,
    10,
    authorization
  );
  res.send(responseCreate);
});

app.post("/cashInvoices", async (req, res) => {
  const authenticateService = new AuthenticateService();

  const { accessToken } = await authenticateService.getAccessToken();

  const authorization = `Bearer ${accessToken}`;

  console.log(authorization);

  const document = new SimpleDocument();
  const items = [];
  const simpleItem = new SimpleProductItem();
  simpleItem.sku = "customer-product-sku";
  simpleItem.name = "customer-product-name";
  simpleItem.type = 5;
  // ประเภทสินค้า
  // 1 = บริการ (service)
  // 3 = สินค้าไม่นับสต๊อก (non inventory)
  // 5 = สินค้านับสต๊อก (inventory)
  simpleItem.total = 1000;
  simpleItem.pricePerUnit = 200;
  simpleItem.quantity = 5;
  simpleItem.unitName = "unit";
  simpleItem.buyChartOfAccountCode = "";
  simpleItem.sellChartOfAccountCode = "41110";
  simpleItem.description = "product-description";
  items.push(simpleItem);

  document.recordId = 0;
  document.contactCode = "exam-contact-code";
  document.contactName = "name-customer";
  document.contactAddress = "customer-contact-address";
  document.contactTaxId = "1234567890123";
  document.contactBranch = "main-branch";
  document.contactPerson = "contact-person";
  document.contactEmail = "exam-contact-email";
  document.contactNumber = "099-999-9999";
  document.contactZipCode = "11000";
  document.contactGroup = 1;
  document.publishedOn = "2025-07-22";
  document.creditType = 3;
  document.creditDays = 0;
  document.dueDate = "2025-07-22";
  document.salesName = "Sale man 001";
  document.projectName = "project SDK";
  document.reference = "INV2025";
  document.isVatInclusive = false;
  document.isVat = false;
  document.useReceiptDeduction = false;
  document.subTotal = 1000;
  document.discountPercentage = 5;
  document.discountAmount = 50;
  document.totalAfterDiscount = 50;
  document.items = items;
  document.documentShowWithholdingTax = false;
  document.documentStructureType = "Simple document";
  document.grandTotal = 950;

  const cashInvoiceService = new CashInvoicesService();
  const responseCreate = await cashInvoiceService.createCashInvoice(
    authorization,
    document
  );
  res.send(responseCreate);
});

app.post("/cashInvoices/with-payment", async (req, res) => {
  // structureType: SimpleDocumentWithPaymentReceivingCash
  // structureType: SimpleDocumentWithPaymentReceivingCheque
  // structureType: SimpleDocumentWithPaymentReceivingTransfer
  // structureType: SimpleDocumentWithPaymentReceivingOtherChannel

    const authenticateService = new AuthenticateService();

    const { accessToken } = await authenticateService.getAccessToken();

    const authorization = `Bearer ${accessToken}`;

    console.log(authorization);

  const document = new SimpleDocument();
  const items = [];
  const simpleItem = new SimpleDocumentWithPaymentReceiving();
  simpleItem.sku = "customer-product-sku";
  simpleItem.name = "customer-product-name";
  simpleItem.type = 5;
  // ประเภทสินค้า
  // 1 = บริการ (service)
  // 3 = สินค้าไม่นับสต๊อก (non inventory)
  // 5 = สินค้านับสต๊อก (inventory)
  simpleItem.total = 1000;
  simpleItem.pricePerUnit = 200;
  simpleItem.quantity = 5;
  simpleItem.unitName = "unit";
  simpleItem.buyChartOfAccountCode = "";
  simpleItem.sellChartOfAccountCode = "41110";
  simpleItem.description = "product-description";
  items.push(simpleItem);

  document.recordId = 0;
  document.contactCode = "exam-contact-code";
  document.contactName = "name-customer";
  document.contactAddress = "customer-contact-address";
  document.contactTaxId = "1234567890123";
  document.contactBranch = "main-branch";
  document.contactPerson = "contact-person";
  document.contactEmail = "exam-contact-email";
  document.contactNumber = "099-999-9999";
  document.contactZipCode = "11000";
  document.contactGroup = 1;
  document.publishedOn = "2025-07-22";
  document.creditType = 3;
  document.creditDays = 0;
  document.dueDate = "2025-07-22";
  document.salesName = "Sale man 001";
  document.projectName = "project SDK";
  document.reference = "INV2025";
  document.isVatInclusive = false;
  document.isVat = false;
  document.useReceiptDeduction = false;
  document.subTotal = 1000;
  document.discountPercentage = 5;
  document.discountAmount = 50;
  document.totalAfterDiscount = 50;
  document.items = items;
  document.documentShowWithholdingTax = false;
  document.documentStructureType = "SimpleDocumentWithPaymentReceivingCash";
  document.grandTotal = 950;

    const cashInvoiceService = new CashInvoicesService();
    const responseCreate = await cashInvoiceService.createCashInvoiceWithPayment(
        authorization,
        document
    );
    res.send(responseCreate);
});
app.post("/taxInvoices", async (req, res) => {
  const authenticationApi = new flowAccountOpenApi.AuthenticationApi();
  const contentType = "'application/x-www-form-urlencoded'"; // {String}
  const grantType = "client_credentials"; // {String}
  const scope = "flowaccount-api"; // {String}

  let accessToken;

  await authenticationApi
    .tokenPost(contentType, grantType, scope, client, secret)
    .then((response) => {
      console.log("response body tokenPost:", response.body.accessToken);
      accessToken = response.body.accessToken;
    })
    .catch((error) => {
      console.log("error:", error);
    });

  const authorization = `Bearer ${accessToken}`;
  const api = new flowAccountOpenApi.TaxInvoiceApi();

  const document = new SimpleDocument();
  const items = [];
  const simpleItem = new SimpleProductItem();
  simpleItem.sku = "customer-product-sku";
  simpleItem.name = "customer-product-name";
  simpleItem.type = 5;
  // ประเภทสินค้า
  // 1 = บริการ (service)
  // 3 = สินค้าไม่นับสต๊อก (non inventory)
  // 5 = สินค้านับสต๊อก (inventory)
  simpleItem.total = 1000;
  simpleItem.pricePerUnit = 200;
  simpleItem.quantity = 5;
  simpleItem.unitName = "unit";
  simpleItem.buyChartOfAccountCode = "";
  simpleItem.sellChartOfAccountCode = "41110";
  simpleItem.description = "product-description";
  items.push(simpleItem);

  document.recordId = 0;
  document.contactCode = "exam-contact-code";
  document.contactName = "name-customer";
  document.contactAddress = "customer-contact-address";
  document.contactTaxId = "1234567890123";
  document.contactBranch = "main-branch";
  document.contactPerson = "contact-person";
  document.contactEmail = "exam-contact-email";
  document.contactNumber = "099-999-9999";
  document.contactZipCode = "11000";
  document.contactGroup = 1;
  document.publishedOn = "2025-07-22";
  document.creditType = 3;
  document.creditDays = 0;
  document.dueDate = "2025-07-22";
  document.salesName = "Sale man 001";
  document.projectName = "project SDK";
  document.reference = "INV2025";
  document.isVatInclusive = false;
  document.isVat = false;
  document.useReceiptDeduction = false;
  document.subTotal = 1000;
  document.discountPercentage = 5;
  document.discountAmount = 50;
  document.totalAfterDiscount = 50;
  document.items = items;
  document.documentShowWithholdingTax = false;
  document.documentStructureType = "Simple document";
  document.grandTotal = 950;

  const taxInvoiceService = new TaxInvoiceService();
  const response = await taxInvoiceService.createTaxInvoice(
    authorization,
    document
  );
  res.send(response);
  // api.taxInvoicesPost(authorization, document)
  //     .then(response => {
  //         console.log( "response create cash invoice :", response.body)
  //         res.send(response.body)
  //     })
  //     .catch(error => {
  //         console.log("error:", error)
  //         res.send(error)
  //     })
});

app.listen(port, () => {
  console.log(`server start is on port: ${port}`);
});
