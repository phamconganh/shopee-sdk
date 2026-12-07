// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class BusinessInsightsManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Provide all metrics currently available on the Business Insights Buybox dashboard, including metrics not explicitly requested by Local (for example, CTR), covering both:Shop-level performanceProduct-level performance
     *
     * Only available in Brazil (BR).
     *
     * @param {GetMarketingHotListingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMarketingHotListingResponse>} Promise resolving to the response
     */
    async getMarketingHotListing(params, options) {
        return ShopeeFetch.fetch(this.config, "/business_insights/get_marketing_hot_listing", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=business-insights.manager.js.map