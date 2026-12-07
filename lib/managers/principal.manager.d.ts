import { GetClipVideoPerformanceRequest, GetClipVideoPerformanceResponse, GetContentAffiliatePerformanceRequest, GetContentAffiliatePerformanceResponse, GetPrincipalAffiliatePerformanceRequest, GetPrincipalAffiliatePerformanceResponse, GetPrincipalLivestreamPerformanceRequest, GetPrincipalLivestreamPerformanceResponse, GetPrincipalSalesPerformanceDetailRequest, GetPrincipalSalesPerformanceDetailResponse, GetPrincipalVideoPerformanceRequest, GetPrincipalVideoPerformanceResponse, GetSessionLivestreamPerformanceRequest, GetSessionLivestreamPerformanceResponse, GetShopAffiliatePerformanceRequest, GetShopAffiliatePerformanceResponse, GetShopLivestreamPerformanceRequest, GetShopLivestreamPerformanceResponse, GetShopSalesPerformanceDetailRequest, GetShopSalesPerformanceDetailResponse, GetShopVideoPerformanceRequest, GetShopVideoPerformanceResponse } from "../schemas/principal.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class PrincipalManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Queries video clip performance data for the specified videos within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and video-level detailed metrics.
     *
     * @param {GetClipVideoPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetClipVideoPerformanceResponse>} Promise resolving to the response
     */
    getClipVideoPerformance(params: GetClipVideoPerformanceRequest, options?: RequestOptions): Promise<GetClipVideoPerformanceResponse>;
    /**
     * Queries affiliate performance data for the specified content items within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and content-level detailed metrics with placed-order and confirmed-order views.
     *
     * @param {GetContentAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetContentAffiliatePerformanceResponse>} Promise resolving to the response
     */
    getContentAffiliatePerformance(params: GetContentAffiliatePerformanceRequest, options?: RequestOptions): Promise<GetContentAffiliatePerformanceResponse>;
    /**
     * Queries affiliate performance data for the specified principal within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics with placed-order and confirmed-order views.
     *
     * @param {GetPrincipalAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalAffiliatePerformanceResponse>} Promise resolving to the response
     */
    getPrincipalAffiliatePerformance(params: GetPrincipalAffiliatePerformanceRequest, options?: RequestOptions): Promise<GetPrincipalAffiliatePerformanceResponse>;
    /**
     * Queries livestream performance data for the specified principal within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics.
     *
     * @param {GetPrincipalLivestreamPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalLivestreamPerformanceResponse>} Promise resolving to the response
     */
    getPrincipalLivestreamPerformance(params: GetPrincipalLivestreamPerformanceRequest, options?: RequestOptions): Promise<GetPrincipalLivestreamPerformanceResponse>;
    /**
     * Queries the business performance data aggregated at principal level for the specified regions within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics.
     *
     * @param {GetPrincipalSalesPerformanceDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalSalesPerformanceDetailResponse>} Promise resolving to the response
     */
    getPrincipalSalesPerformanceDetail(params: GetPrincipalSalesPerformanceDetailRequest, options?: RequestOptions): Promise<GetPrincipalSalesPerformanceDetailResponse>;
    /**
     * Queries video performance data for the specified principal within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics.
     *
     * @param {GetPrincipalVideoPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalVideoPerformanceResponse>} Promise resolving to the response
     */
    getPrincipalVideoPerformance(params: GetPrincipalVideoPerformanceRequest, options?: RequestOptions): Promise<GetPrincipalVideoPerformanceResponse>;
    /**
     * Queries livestream session performance data for the specified sessions within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and session-level detailed metrics.
     *
     * @param {GetSessionLivestreamPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSessionLivestreamPerformanceResponse>} Promise resolving to the response
     */
    getSessionLivestreamPerformance(params: GetSessionLivestreamPerformanceRequest, options?: RequestOptions): Promise<GetSessionLivestreamPerformanceResponse>;
    /**
     * Queries affiliate performance data for the specified shops within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and shop-level detailed metrics with placed-order and confirmed-order views.
     *
     * @param {GetShopAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopAffiliatePerformanceResponse>} Promise resolving to the response
     */
    getShopAffiliatePerformance(params: GetShopAffiliatePerformanceRequest, options?: RequestOptions): Promise<GetShopAffiliatePerformanceResponse>;
    /**
     * Queries livestream performance data for the specified shops within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and shop-level detailed metrics.
     *
     * @param {GetShopLivestreamPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopLivestreamPerformanceResponse>} Promise resolving to the response
     */
    getShopLivestreamPerformance(params: GetShopLivestreamPerformanceRequest, options?: RequestOptions): Promise<GetShopLivestreamPerformanceResponse>;
    /**
     * Queries the business performance data of stores under the specified entity within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and store-level detailed metrics.
     *
     * @param {GetShopSalesPerformanceDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopSalesPerformanceDetailResponse>} Promise resolving to the response
     */
    getShopSalesPerformanceDetail(params: GetShopSalesPerformanceDetailRequest, options?: RequestOptions): Promise<GetShopSalesPerformanceDetailResponse>;
    /**
     * Queries video performance data for the specified shops within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and shop-level detailed metrics.
     *
     * @param {GetShopVideoPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopVideoPerformanceResponse>} Promise resolving to the response
     */
    getShopVideoPerformance(params: GetShopVideoPerformanceRequest, options?: RequestOptions): Promise<GetShopVideoPerformanceResponse>;
}
