// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class MerchantManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Use this call to get information of merchant
     *
     * @param {GetMerchantInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantInfoResponse>} Promise resolving to the response
     */
    async getMerchantInfo(params, options) {
        return ShopeeFetch.fetch(this.config, "/merchant/get_merchant_info", {
            method: "GET",
            auth: "merchant",
            params: params,
            request: options,
            timestampPaths: ["auth_time", "expire_time"],
        });
    }
    /**
     * Use this api to get seller’s courier prepaid account.
     *
     * @param {GetMerchantPrepaidAccountListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantPrepaidAccountListResponse>} Promise resolving to the response
     */
    async getMerchantPrepaidAccountList(params, options) {
        return ShopeeFetch.fetch(this.config, "/merchant/get_merchant_prepaid_account_list", {
            method: "GET",
            auth: "merchant",
            params: params,
            request: options,
        });
    }
    /**
     * Get merchant warehouse with page
     *
     * @param {GetMerchantWarehouseListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantWarehouseListResponse>} Promise resolving to the response
     */
    async getMerchantWarehouseList(params, options) {
        return ShopeeFetch.fetch(this.config, "/merchant/get_merchant_warehouse_list", {
            method: "POST",
            auth: "merchant",
            body: params,
            request: options,
        });
    }
    /**
     * get merchant warehouse location list
     *
     * @param {GetMerchantWarehouseLocationListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMerchantWarehouseLocationListResponse>} Promise resolving to the response
     */
    async getMerchantWarehouseLocationList(params, options) {
        return ShopeeFetch.fetch(this.config, "/merchant/get_merchant_warehouse_location_list", {
            method: "GET",
            auth: "merchant",
            params: params,
            request: options,
        });
    }
    /**
     * Use this call to get shop_list bound to merchant_id.
     *
     * @param {GetShopListByMerchantRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopListByMerchantResponse>} Promise resolving to the response
     */
    async getShopListByMerchant(params, options) {
        return ShopeeFetch.fetch(this.config, "/merchant/get_shop_list_by_merchant", {
            method: "GET",
            auth: "merchant",
            params: params,
            request: options,
        });
    }
    /**
     * Get eligible shop list by warehouse id
     *
     * @param {GetWarehouseEligibleShopListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWarehouseEligibleShopListResponse>} Promise resolving to the response
     */
    async getWarehouseEligibleShopList(params, options) {
        return ShopeeFetch.fetch(this.config, "/merchant/get_warehouse_eligible_shop_list", {
            method: "POST",
            auth: "merchant",
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=merchant.manager.js.map