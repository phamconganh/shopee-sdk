import { GetMarketingHotListingRequest, GetMarketingHotListingResponse } from "../schemas/business-insights.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class BusinessInsightsManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Provide all metrics currently available on the Business Insights Buybox dashboard, including metrics not explicitly requested by Local (for example, CTR), covering both:Shop-level performanceProduct-level performance
     *
     * Only available in Brazil (BR).
     *
     * @param {GetMarketingHotListingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMarketingHotListingResponse>} Promise resolving to the response
     */
    getMarketingHotListing(params: GetMarketingHotListingRequest, options?: RequestOptions): Promise<GetMarketingHotListingResponse>;
}
