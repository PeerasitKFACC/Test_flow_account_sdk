// @ts-ignore
import { CashInvoiceApi, SimpleDocument, SimpleDocumentResponse } from "@flowaccount/openapi-sdk";


export class CashInvoicesService {
    private cashInvoicesApi:  CashInvoiceApi

    constructor() {
        this.cashInvoicesApi = new CashInvoiceApi()
    }

    public async createCashInvoice(accessToken: string, document: SimpleDocument): Promise<SimpleDocumentResponse> {
        const result = await this.cashInvoicesApi.cashInvoicesPost(accessToken, document)

        return result.body
    }
}

