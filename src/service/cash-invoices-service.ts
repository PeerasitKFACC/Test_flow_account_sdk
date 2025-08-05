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
import {UpdateSimpleDocument} from "@flowaccount/openapi-sdk/model/updateSimpleDocument";
import {DeleteResponse} from "@flowaccount/openapi-sdk/model/deleteResponse";
import {RequestFile} from "@flowaccount/openapi-sdk/api/apis";
import {AttachmentResponse} from "@flowaccount/openapi-sdk/model/attachmentResponse";
import {SendEmailCoppies} from "@flowaccount/openapi-sdk/model/sendEmailCoppies";
import {SendEmailResponse} from "@flowaccount/openapi-sdk/model/sendEmailResponse";
import {ShareDocument} from "@flowaccount/openapi-sdk/model/shareDocument";
import {ShareDocumentResponse} from "@flowaccount/openapi-sdk/model/shareDocumentResponse";


export class CashInvoicesService {
    private cashInvoicesApi:  CashInvoiceApi

    constructor() {
        this.cashInvoicesApi = new CashInvoiceApi()
    }

    public async getCashInvoice(currentPage: number, pageSize: number, authorization: string, searchString?: string, range?: string, month?: string, year?: string, startDate?: string, endDate?: string): Promise<AllDocumentResponse> {
        const result = await this.cashInvoicesApi.cashInvoicesGet(currentPage, pageSize, authorization, searchString, range, month, year, startDate, endDate);

        return result.body
    }

    public async getCashInvoiceById(authorization: string, id: string): Promise<AllDocumentResponse> {
        const result = await this.cashInvoicesApi.cashInvoicesIdGet(authorization, id);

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

    public async editCADocument(authorization: string, id: string, updateSimpleDocument: UpdateSimpleDocument): Promise<InlineDocumentResponse>{
        const result = await this.cashInvoicesApi.cashInvoicesIdPut(authorization, id, updateSimpleDocument)
        return result.body
    }

    public async deleteCADocument(authorization: string, id: string): Promise<DeleteResponse>{
        const result = await this.cashInvoicesApi.cashInvoicesIdDelete(authorization, id)
        return result.body
    }

    public async changeStatusCADocument(authorization: string, id: string, statusId: string): Promise<InlineDocumentResponse>{
        const result = await this.cashInvoicesApi.cashInvoicesIdStatusStatusIdPost(authorization, id, statusId)
        return result.body
    }

    public async attachFileInCADocument(authorization: string, id: string, file?: RequestFile): Promise<AttachmentResponse>{
        const result = await this.cashInvoicesApi.cashInvoicesIdAttachmentPost(authorization, id, file)
        return result.body
    }

    public async sendEmailCADocument(authorization: string, sendEmailCoppies: SendEmailCoppies): Promise<SendEmailResponse>{
        const result = await this.cashInvoicesApi.cashInvoicesEmailDocumentPost(authorization, sendEmailCoppies)
        return result.body
    }

    public async shareLinkCADocument(authorization: string, shareDocument: ShareDocument): Promise<ShareDocumentResponse>{
        const result = await this.cashInvoicesApi.cashInvoicesSharedocumentPost(authorization, shareDocument)
        return result.body
    }
}

