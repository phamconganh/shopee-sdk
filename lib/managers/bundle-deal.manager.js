// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class BundleDealManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * create bundle deal. Relevant restrictions refer to FAQ：https://open.shopee.com/faq/254
     *
     * @param {AddBundleDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddBundleDealResponse>} Promise resolving to the response
     */
    async addBundleDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/add_bundle_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * add product to bundle deal
     *
     * @param {AddBundleDealItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddBundleDealItemResponse>} Promise resolving to the response
     */
    async addBundleDealItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/add_bundle_deal_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * delete bundle deal
     *
     * @param {DeleteBundleDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteBundleDealResponse>} Promise resolving to the response
     */
    async deleteBundleDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/delete_bundle_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * delete product in bundle deal
     *
     * @param {DeleteBundleDealItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteBundleDealItemResponse>} Promise resolving to the response
     */
    async deleteBundleDealItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/delete_bundle_deal_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * end bundle deal
     *
     * @param {EndBundleDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndBundleDealResponse>} Promise resolving to the response
     */
    async endBundleDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/end_bundle_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * get bundle deal detail
     *
     * @param {GetBundleDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBundleDealResponse>} Promise resolving to the response
     */
    async getBundleDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/get_bundle_deal", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.start_time", "response.end_time"],
        });
    }
    /**
     * get bundle deal item
     *
     * @param {GetBundleDealItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBundleDealItemResponse>} Promise resolving to the response
     */
    async getBundleDealItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/get_bundle_deal_item", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * get bundle deal list
     *
     * @param {GetBundleDealListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBundleDealListResponse>} Promise resolving to the response
     */
    async getBundleDealList(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/get_bundle_deal_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.bundle_deal_list.start_time",
                "response.bundle_deal_list.end_time",
            ],
        });
    }
    /**
     * update bundle deal. Relevant restrictions refer to FAQ：https://open.shopee.com/faq/254
     *
     * @param {UpdateBundleDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateBundleDealResponse>} Promise resolving to the response
     */
    async updateBundleDeal(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/update_bundle_deal", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
            timestampPaths: ["response.start_time", "response.end_time"],
        });
    }
    /**
     * update product in bundle deal
     *
     * @param {UpdateBundleDealItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateBundleDealItemResponse>} Promise resolving to the response
     */
    async updateBundleDealItem(params, options) {
        return ShopeeFetch.fetch(this.config, "/bundle_deal/update_bundle_deal_item", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=bundle-deal.manager.js.map