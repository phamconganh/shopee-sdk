import { GetMerchantInfoRequest, GetMerchantInfoResponse, GetMerchantPrepaidAccountListRequest, GetMerchantPrepaidAccountListResponse, GetMerchantWarehouseListRequest, GetMerchantWarehouseListResponse, GetMerchantWarehouseLocationListRequest, GetMerchantWarehouseLocationListResponse, GetShopListByMerchantRequest, GetShopListByMerchantResponse, GetWarehouseEligibleShopListRequest, GetWarehouseEligibleShopListResponse } from "../schemas/merchant.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class MerchantManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Use this call to get information of merchant
     *
     * @param {GetMerchantInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantInfoResponse>} Promise resolving to the response
     */
    getMerchantInfo(params?: GetMerchantInfoRequest, options?: RequestOptions): Promise<GetMerchantInfoResponse>;
    /**
     * Use this api to get seller’s courier prepaid account.
     *
     * @param {GetMerchantPrepaidAccountListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantPrepaidAccountListResponse>} Promise resolving to the response
     */
    getMerchantPrepaidAccountList(params: GetMerchantPrepaidAccountListRequest, options?: RequestOptions): Promise<GetMerchantPrepaidAccountListResponse>;
    /**
     * Get merchant warehouse with page
     *
     * @param {GetMerchantWarehouseListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantWarehouseListResponse>} Promise resolving to the response
     */
    getMerchantWarehouseList(params: GetMerchantWarehouseListRequest, options?: RequestOptions): Promise<GetMerchantWarehouseListResponse>;
    /**
     * get merchant warehouse location list
     *
     * @param {GetMerchantWarehouseLocationListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantWarehouseLocationListResponse>} Promise resolving to the response
     */
    getMerchantWarehouseLocationList(params?: GetMerchantWarehouseLocationListRequest, options?: RequestOptions): Promise<GetMerchantWarehouseLocationListResponse>;
    /**
     * Use this call to get shop_list bound to merchant_id.
     *
     * @param {GetShopListByMerchantRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopListByMerchantResponse>} Promise resolving to the response
     */
    getShopListByMerchant(params: GetShopListByMerchantRequest, options?: RequestOptions): Promise<GetShopListByMerchantResponse>;
    /**
     * Get eligible shop list by warehouse id
     *
     * @param {GetWarehouseEligibleShopListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWarehouseEligibleShopListResponse>} Promise resolving to the response
     */
    getWarehouseEligibleShopList(params: GetWarehouseEligibleShopListRequest, options?: RequestOptions): Promise<GetWarehouseEligibleShopListResponse>;
}
