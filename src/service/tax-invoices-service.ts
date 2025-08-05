// @ts-ignore
import { SimpleDocument, SimpleDocumentResponse, TaxInvoiceApi } from "@flowaccount/openapi-sdk";

export class TaxInvoiceService {
    private taxInvoiceApi: TaxInvoiceApi

    constructor() {
        this.taxInvoiceApi = new TaxInvoiceApi()
    }

    public async createTaxInvoice(accessToken: string, document: SimpleDocument): Promise<SimpleDocumentResponse> {
       const result = await this.taxInvoiceApi.taxInvoicesPost(accessToken, document)

       return result.body
    }
}