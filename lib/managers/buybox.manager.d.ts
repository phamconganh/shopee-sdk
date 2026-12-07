import { GetBuyboxModelPerformanceRequest, GetBuyboxModelPerformanceResponse, GetBuyboxModelsByModelIdRequest, GetBuyboxModelsByModelIdResponse, GetBuyboxModelsByShopIdRequest, GetBuyboxModelsByShopIdResponse, GetBuyboxShopPerformanceRequest, GetBuyboxShopPerformanceResponse, UpdateBuyboxModelEnrollmentRequest, UpdateBuyboxModelEnrollmentResponse } from "../schemas/buybox.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class BuyboxManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Get Buybox model performance by model IDs for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxModelPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxModelPerformanceResponse>} Promise resolving to the response
     */
    getBuyboxModelPerformance(params: GetBuyboxModelPerformanceRequest, options?: RequestOptions): Promise<GetBuyboxModelPerformanceResponse>;
    /**
     * Get Buybox model information by model IDs for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxModelsByModelIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxModelsByModelIdResponse>} Promise resolving to the response
     */
    getBuyboxModelsByModelId(params: GetBuyboxModelsByModelIdRequest, options?: RequestOptions): Promise<GetBuyboxModelsByModelIdResponse>;
    /**
     * Get the paginated Buybox model list for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxModelsByShopIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxModelsByShopIdResponse>} Promise resolving to the response
     */
    getBuyboxModelsByShopId(params?: GetBuyboxModelsByShopIdRequest, options?: RequestOptions): Promise<GetBuyboxModelsByShopIdResponse>;
    /**
     * Get Buybox shop performance for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {GetBuyboxShopPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBuyboxShopPerformanceResponse>} Promise resolving to the response
     */
    getBuyboxShopPerformance(params?: GetBuyboxShopPerformanceRequest, options?: RequestOptions): Promise<GetBuyboxShopPerformanceResponse>;
    /**
     * Update Buybox model enrollment status for the authorized shop.
     *
     * Only available in Brazil (BR).
     *
     * @param {UpdateBuyboxModelEnrollmentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateBuyboxModelEnrollmentResponse>} Promise resolving to the response
     */
    updateBuyboxModelEnrollment(params: UpdateBuyboxModelEnrollmentRequest, options?: RequestOptions): Promise<UpdateBuyboxModelEnrollmentResponse>;
}
