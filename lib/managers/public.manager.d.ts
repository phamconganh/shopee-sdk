import { GetAccessTokenRequest, GetAccessTokenResponse, GetMerchantsByPartnerRequest, GetMerchantsByPartnerResponse, GetShopeeIpRangesRequest, GetShopeeIpRangesResponse, GetShopsByPartnerRequest, GetShopsByPartnerResponse, GetTokenByResendCodeRequest, GetTokenByResendCodeResponse, RefreshAccessTokenRequest, RefreshAccessTokenResponse } from "../schemas/public.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class PublicManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Use the code from the authorization step to call this API to obtain the authorized shop_id, merchant_id, supplier_id, or user_id, and its corresponding access_token and refresh_token.
     *
     * @param {GetAccessTokenRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAccessTokenResponse>} Promise resolving to the response
     */
    getAccessToken(params: GetAccessTokenRequest, options?: RequestOptions): Promise<GetAccessTokenResponse>;
    /**
     * Use this API to get basic info of merchants which have authorized to the partner.
     *
     * @param {GetMerchantsByPartnerRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantsByPartnerResponse>} Promise resolving to the response
     */
    getMerchantsByPartner(params?: GetMerchantsByPartnerRequest, options?: RequestOptions): Promise<GetMerchantsByPartnerResponse>;
    /**
     * You can get shopee ip address ranges through this open api.
     *
     * @param {GetShopeeIpRangesRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopeeIpRangesResponse>} Promise resolving to the response
     */
    getShopeeIpRanges(params?: GetShopeeIpRangesRequest, options?: RequestOptions): Promise<GetShopeeIpRangesResponse>;
    /**
     * get basic info of shops which have authorized to the partner.
     *
     * @param {GetShopsByPartnerRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopsByPartnerResponse>} Promise resolving to the response
     */
    getShopsByPartner(params?: GetShopsByPartnerRequest, options?: RequestOptions): Promise<GetShopsByPartnerResponse>;
    /**
     * Use the resend code to get access token and refresh token. When you lost your access token or refresh token, you can go to authorization management page to resend code by yourselves. You can only use this endpoint in live environment, we don't support in test-stable environment.
     *
     * @param {GetTokenByResendCodeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTokenByResendCodeResponse>} Promise resolving to the response
     */
    getTokenByResendCode(params: GetTokenByResendCodeRequest, options?: RequestOptions): Promise<GetTokenByResendCodeResponse>;
    /**
     * Use this API to refresh the access_token after it expires. Refresh_token can be used once only, this API will also return a new refresh_token. Please use the new refresh_token for the next RefreshAccessToken call
     *
     * @param {RefreshAccessTokenRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<RefreshAccessTokenResponse>} Promise resolving to the response
     */
    refreshAccessToken(params: RefreshAccessTokenRequest, options?: RequestOptions): Promise<RefreshAccessTokenResponse>;
}
