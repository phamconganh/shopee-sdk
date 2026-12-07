// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class BuyboxManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Get Buybox model performance by model IDs for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxModelPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxModelPerformanceResponse>} Promise resolving to the response
     */
    async getBuyboxModelPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/buybox/get_buybox_model_performance", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Get Buybox model information by model IDs for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxModelsByModelIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxModelsByModelIdResponse>} Promise resolving to the response
     */
    async getBuyboxModelsByModelId(params, options) {
        return ShopeeFetch.fetch(this.config, "/buybox/get_buybox_models_by_model_id", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Get the paginated Buybox model list for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxModelsByShopIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxModelsByShopIdResponse>} Promise resolving to the response
     */
    async getBuyboxModelsByShopId(params, options) {
        return ShopeeFetch.fetch(this.config, "/buybox/get_buybox_models_by_shop_id", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Get Buybox shop performance for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxShopPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxShopPerformanceResponse>} Promise resolving to the response
     */
    async getBuyboxShopPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/buybox/get_buybox_shop_performance", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Update Buybox model enrollment status for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {UpdateBuyboxModelEnrollmentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateBuyboxModelEnrollmentResponse>} Promise resolving to the response
     */
    async updateBuyboxModelEnrollment(params, options) {
        return ShopeeFetch.fetch(this.config, "/buybox/update_buybox_model_enrollment", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=buybox.manager.js.map