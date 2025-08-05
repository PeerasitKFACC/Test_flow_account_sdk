// @ts-ignore
import {
    AllDocumentResponse,
    CashInvoiceApi, InlineDocumentResponse,
    SimpleDocument,
    SimpleDocumentResponse,
    SimpleDocumentWithPaymentReceiving,
    UpgradeInlineDocument, UpgradeInlineDocumentWithPaymentReceiving,
    UpgradeSimpleDocument,
    UpgradeSimpleDocumentWithPaymentReceiving
} from "@flowaccount/openapi-sdk";


export class CashInvoicesService {
    private cashInvoicesApi:  CashInvoiceApi

    constructor() {
        this.cashInvoicesApi = new CashInvoiceApi()
    }

    public async getCashInvoice(currentPage: number, pageSize: number, authorization: string, searchString?: string, range?: string, month?: string, year?: string, startDate?: string, endDate?: string): Promise<AllDocumentResponse> {
        const result = await this.cashInvoicesApi.cashInvoicesGet(currentPage, pageSize, authorization, searchString, range, month, year, startDate, endDate);

        return result.body
    }

    public async createCashInvoice(accessToken: string, document: SimpleDocument): Promise<SimpleDocumentResponse> {
        const result = await this.cashInvoicesApi.cashInvoicesPost(accessToken, document)

        return result.body
    }

    public async createCashInvoiceWithPayment(authorization: string, simpleDocumentWithPaymentReceiving: SimpleDocumentWithPaymentReceiving): Promise<SimpleDocumentResponse> {
        const result = await this.cashInvoicesApi.cashInvoicesWithPaymentPost(authorization,simpleDocumentWithPaymentReceiving)

        return result.body
    }

    public async upgradeQTtoCADocument(authorization: string, upgradeSimpleDocument: UpgradeSimpleDocument): Promise<SimpleDocumentResponse> {
        const result = await this.cashInvoicesApi.upgradeCashInvoicesPost(authorization, upgradeSimpleDocument)
        return result.body
    }

    public async upgradeQTtoCADocumentWithPayment(authorization: string, upgradeSimpleDocumentWithPaymentReceiving: UpgradeSimpleDocumentWithPaymentReceiving): Promise<SimpleDocumentResponse>{
        const result = await this.cashInvoicesApi.upgradeCashInvoicesWithPaymentPost(authorization, upgradeSimpleDocumentWithPaymentReceiving)
        return result.body
    }

    public async upgradeQTtoCADocumentInline(authorization: string, upgradeInlineDocument: UpgradeInlineDocument): Promise<InlineDocumentResponse>{
        const result = await this.cashInvoicesApi.upgradeCashInvoicesInlinePost(authorization, upgradeInlineDocument)
        return result.body
    }

    public async upgradeQTtoCADocumentInlineWithPayment(authorization: string, upgradeInlineDocumentWithPaymentReceiving: UpgradeInlineDocumentWithPaymentReceiving): Promise<InlineDocumentResponse>{
        const result = await this.cashInvoicesApi.upgradeCashInvoicesInlineWithPaymentPost(authorization, upgradeInlineDocumentWithPaymentReceiving)
        return result.body
    }
}

