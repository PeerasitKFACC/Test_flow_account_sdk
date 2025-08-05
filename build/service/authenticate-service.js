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
exports.AuthenticateService = void 0;
const openApi_sdk_1 = require("@flowaccount/openApi-sdk");
class AuthenticateService {
    constructor() {
        this.configAuthenticateApi = {
            contentType: 'application/x-www-form-urlencoded',
            grantType: 'client_credentials',
            scope: 'flowaccount-api',
            clientId: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
        };
        this.authenticateApi = new openApi_sdk_1.AuthenticationApi();
    }
    getAccessToken(guid) {
        return __awaiter(this, void 0, void 0, function* () {
            const { contentType, grantType, scope, clientId, clientSecret } = this.configAuthenticateApi;
            const res = yield this.authenticateApi.tokenPost(contentType, grantType, scope, clientId, clientSecret, guid);
            return res.body;
        });
    }
}
exports.AuthenticateService = AuthenticateService;
