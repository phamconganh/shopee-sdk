import { ShopeeConfig } from "../sdk.js";
import { AccessToken } from "../schemas/access-token.js";
import { GetTokenByResendCodeRequest } from "../schemas/public.js";
import { BaseManager } from "./base.manager.js";
export declare class AuthManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /** Exchange a code; userId selects an entry from the returned user_id_list locally. */
    getAccessToken(code: string, shopId?: number, mainAccountId?: number, userId?: number): Promise<AccessToken>;
    getAccessTokenByResendCode(params: GetTokenByResendCodeRequest): Promise<AccessToken>;
    /**
     * Refresh one identity. For users, pass undefined shop/merchant IDs and the userId; for
     * principals, pass only the principalId.
     */
    getRefreshToken(refreshToken: string, shopId?: number, merchantId?: number, userId?: number, principalId?: number): Promise<AccessToken>;
}
