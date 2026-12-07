// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class AddOnDealManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Add Add-on Deal
     *
     * @param {AddAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAddOnDealResponse>} Promise resolving to the response
     */
    async addAddOnDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/add_add_on_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Add Add-on Deal Main Item
     *
     * @param {AddAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAddOnDealMainItemResponse>} Promise resolving to the response
     */
    async addAddOnDealMainItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/add_add_on_deal_main_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Add Add-on Deal Sub Item
     *
     * @param {AddAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAddOnDealSubItemResponse>} Promise resolving to the response
     */
    async addAddOnDealSubItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/add_add_on_deal_sub_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Delete Add-on Deal
     *
     * @param {DeleteAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteAddOnDealResponse>} Promise resolving to the response
     */
    async deleteAddOnDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/delete_add_on_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Delete Add-on Deal Main Item
     *
     * @param {DeleteAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteAddOnDealMainItemResponse>} Promise resolving to the response
     */
    async deleteAddOnDealMainItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/delete_add_on_deal_main_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Delete Add-on Deal Sub Item
     *
     * @param {DeleteAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteAddOnDealSubItemResponse>} Promise resolving to the response
     */
    async deleteAddOnDealSubItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/delete_add_on_deal_sub_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * End Add-on Deal
     *
     * @param {EndAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndAddOnDealResponse>} Promise resolving to the response
     */
    async endAddOnDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/end_add_on_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Get Add-on Deal
     *
     * @param {GetAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealResponse>} Promise resolving to the response
     */
    async getAddOnDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/get_add_on_deal", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Get Add-on Deal List
     *
     * @param {GetAddOnDealListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealListResponse>} Promise resolving to the response
     */
    async getAddOnDealList(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/get_add_on_deal_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Get Add-on Deal Main Item
     *
     * @param {GetAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealMainItemResponse>} Promise resolving to the response
     */
    async getAddOnDealMainItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/get_add_on_deal_main_item", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Get Add-on Deal Sub Item
     *
     * @param {GetAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealSubItemResponse>} Promise resolving to the response
     */
    async getAddOnDealSubItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/get_add_on_deal_sub_item", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Update Add-on Deal
     *
     * @param {UpdateAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAddOnDealResponse>} Promise resolving to the response
     */
    async updateAddOnDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/update_add_on_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Update Add-on Deal Main Item
     *
     * @param {UpdateAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAddOnDealMainItemResponse>} Promise resolving to the response
     */
    async updateAddOnDealMainItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/update_add_on_deal_main_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Update Add-on Deal Sub Item
     *
     * @param {UpdateAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAddOnDealSubItemResponse>} Promise resolving to the response
     */
    async updateAddOnDealSubItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/add_on_deal/update_add_on_deal_sub_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=add-on-deal.manager.js.map