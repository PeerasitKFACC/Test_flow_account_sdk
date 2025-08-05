"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxInvoiceService = void 0;
const taxInvoiceApi_1 = require("@flowaccount/openapi-sdk/api/taxInvoiceApi");
class TaxInvoiceService {
    constructor() {
        this.taxInvoiceApi = new taxInvoiceApi_1.TaxInvoiceApi();
    }
    createTaxInvoice(accessToken, document) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield this.taxInvoiceApi.taxInvoicesPost(accessToken, document);
            return result.body;
        });
    }
}
exports.TaxInvoiceService = TaxInvoiceService;
