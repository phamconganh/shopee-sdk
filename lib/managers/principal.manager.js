// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class PrincipalManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Queries video clip performance data for the specified videos within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and video-level detailed metrics.
     *
     * @param {GetClipVideoPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetClipVideoPerformanceResponse>} Promise resolving to the response
     */
    async getClipVideoPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_clip_video_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries affiliate performance data for the specified content items within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and content-level detailed metrics with placed-order and confirmed-order views.
     *
     * @param {GetContentAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetContentAffiliatePerformanceResponse>} Promise resolving to the response
     */
    async getContentAffiliatePerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_content_affiliate_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries affiliate performance data for the specified principal within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics with placed-order and confirmed-order views.
     *
     * @param {GetPrincipalAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalAffiliatePerformanceResponse>} Promise resolving to the response
     */
    async getPrincipalAffiliatePerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_principal_affiliate_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries livestream performance data for the specified principal within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics.
     *
     * @param {GetPrincipalLivestreamPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalLivestreamPerformanceResponse>} Promise resolving to the response
     */
    async getPrincipalLivestreamPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_principal_livestream_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries the business performance data aggregated at principal level for the specified regions within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics.
     *
     * @param {GetPrincipalSalesPerformanceDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalSalesPerformanceDetailResponse>} Promise resolving to the response
     */
    async getPrincipalSalesPerformanceDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_principal_sales_performance_detail", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries video performance data for the specified principal within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and region-level detailed metrics.
     *
     * @param {GetPrincipalVideoPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPrincipalVideoPerformanceResponse>} Promise resolving to the response
     */
    async getPrincipalVideoPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_principal_video_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries livestream session performance data for the specified sessions within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and session-level detailed metrics.
     *
     * @param {GetSessionLivestreamPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSessionLivestreamPerformanceResponse>} Promise resolving to the response
     */
    async getSessionLivestreamPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_session_livestream_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries affiliate performance data for the specified shops within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and shop-level detailed metrics with placed-order and confirmed-order views.
     *
     * @param {GetShopAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopAffiliatePerformanceResponse>} Promise resolving to the response
     */
    async getShopAffiliatePerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_shop_affiliate_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries livestream performance data for the specified shops within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and shop-level detailed metrics.
     *
     * @param {GetShopLivestreamPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopLivestreamPerformanceResponse>} Promise resolving to the response
     */
    async getShopLivestreamPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_shop_livestream_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries the business performance data of stores under the specified entity within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and store-level detailed metrics.
     *
     * @param {GetShopSalesPerformanceDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopSalesPerformanceDetailResponse>} Promise resolving to the response
     */
    async getShopSalesPerformanceDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_shop_sales_performance_detail", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
    /**
     * Queries video performance data for the specified shops within the selected time range. Supports request granularity by day, week, month, quarter, year, or customize, and returns both overall summary metrics and shop-level detailed metrics.
     *
     * @param {GetShopVideoPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopVideoPerformanceResponse>} Promise resolving to the response
     */
    async getShopVideoPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/principal/get_shop_video_performance", {
            method: "POST",
            auth: "principal",
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=principal.manager.js.map