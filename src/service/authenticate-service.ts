import { AuthenResponse, AuthenticationApi } from '@flowaccount/openApi-sdk'

type ConfigAuthenticateApi = {
    contentType: string
    grantType: string
    scope: string
    clientId: string
    clientSecret: string
    guid?: string
}

export class AuthenticateService {

    private readonly configAuthenticateApi: ConfigAuthenticateApi
    private authenticateApi: AuthenticationApi

    constructor() {
        this.configAuthenticateApi = <ConfigAuthenticateApi>{
            contentType: 'application/x-www-form-urlencoded',
            grantType: 'client_credentials',
            scope: 'flowaccount-api',
            clientId: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
        }
        this.authenticateApi = new AuthenticationApi()
    }

     public async getAccessToken(guid?: string): Promise<AuthenResponse> {
        const { contentType, grantType, scope, clientId, clientSecret } = this.configAuthenticateApi
        const res = await this.authenticateApi.tokenPost(contentType, grantType, scope, clientId, clientSecret, guid)

        return res.body
     }
}
