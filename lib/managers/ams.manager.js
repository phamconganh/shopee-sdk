// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class AmsManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Add all eligible products into the Open Campaign. We will only return the general error that caused the whole task failure, without returning the specific error for each product in the v2.ams.get_open_campaign_batch_task_result API. If you want to get the result for each products, you can use v2.ams.batch_add_products_to_open_campaign by pagination manually, or check the product status by using the GET API after the task progress turn to 100%.
     *
     * @param {AddAllProductsToOpenCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAllProductsToOpenCampaignResponse>} Promise resolving to the response
     */
    async addAllProductsToOpenCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/add_all_products_to_open_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Batch add products to the Open Campaign for a given list of product IDs
     *
     * @param {BatchAddProductsToOpenCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchAddProductsToOpenCampaignResponse>} Promise resolving to the response
     */
    async batchAddProductsToOpenCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/batch_add_products_to_open_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Batch update open campaign settings for a given list of product IDs
     *
     * @param {BatchEditProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchEditProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    async batchEditProductsOpenCampaignSetting(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/batch_edit_products_open_campaign_setting", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Fetch suggested rates for a given list of product IDs
     *
     * @param {BatchGetProductsSuggestedRateRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchGetProductsSuggestedRateResponse>} Promise resolving to the response
     */
    async batchGetProductsSuggestedRate(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/batch_get_products_suggested_rate", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Batch update products from Open Campaign for a given list of product IDs
     *
     * @param {BatchRemoveProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchRemoveProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    async batchRemoveProductsOpenCampaignSetting(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/batch_remove_products_open_campaign_setting", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Create a new campaign with custom product & affiliate selections, and basic info filling.
     *
     * @param {CreateNewTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateNewTargetedCampaignResponse>} Promise resolving to the response
     */
    async createNewTargetedCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/create_new_targeted_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Modify the selected affiliate list in an existing target campaign
     *
     * @param {EditAffiliateListOfTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditAffiliateListOfTargetedCampaignResponse>} Promise resolving to the response
     */
    async editAffiliateListOfTargetedCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/edit_affiliate_list_of_targeted_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Update for all products in the Open Campaign. We will only return the general error that caused the whole task failure, without returning the specific error for each product in the v2.ams.get_open_campaign_batch_task_result API. If you want to get the result for each products, you can use v2.ams.batch_edit_products_open_campaign_setting by pagination manually, or check the product status by using the GET API after the task progress turn to 100%.
     *
     * @param {EditAllProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditAllProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    async editAllProductsOpenCampaignSetting(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/edit_all_products_open_campaign_setting", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Modify the selected product list in an existing target campaign
     *
     * @param {EditProductListOfTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditProductListOfTargetedCampaignResponse>} Promise resolving to the response
     */
    async editProductListOfTargetedCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/edit_product_list_of_targeted_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Retrieve affiliate performance of the shop.
     *
     * @param {GetAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAffiliatePerformanceResponse>} Promise resolving to the response
     */
    async getAffiliatePerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_affiliate_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Check if auto-add new product is currently enabled
     *
     * @param {GetAutoAddNewProductToggleStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAutoAddNewProductToggleStatusResponse>} Promise resolving to the response
     */
    async getAutoAddNewProductToggleStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_auto_add_new_product_toggle_status", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve key metrics for Open and Targeted campaigns
     *
     * @param {GetCampaignKeyMetricsPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCampaignKeyMetricsPerformanceResponse>} Promise resolving to the response
     */
    async getCampaignKeyMetricsPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_campaign_key_metrics_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve content performance of the shop
     *
     * @param {GetContentPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetContentPerformanceResponse>} Promise resolving to the response
     */
    async getContentPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_content_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve the shop's conversion report with details about each order, item, affiliate, campaign.You can filter results using one or multiple time ranges, and the final result will be the intersection of these ranges. Due to data volume limitations, the maximum queryable time span is three months, etc.Maximum data can be viewed is 500 pages, please export data for more details.
     *
     * @param {GetConversionReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetConversionReportResponse>} Promise resolving to the response
     */
    async getConversionReport(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_conversion_report", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Returns affiliates that are saved to managed affiliate list
     *
     * @param {GetManagedAffiliateListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetManagedAffiliateListResponse>} Promise resolving to the response
     */
    async getManagedAffiliateList(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_managed_affiliate_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve all products currently in the Open Campaign, including campaign status, commission rate, and promotion period
     *
     * @param {GetOpenCampaignAddedProductRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignAddedProductResponse>} Promise resolving to the response
     */
    async getOpenCampaignAddedProduct(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_open_campaign_added_product", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.item_list.period_start_time",
                "response.item_list.period_end_time",
                "response.item_list.pending_terminated_time",
                "response.item_list.commission_protection_list.protection_period_end_time",
            ],
        });
    }
    /**
     * Get open campaign batch task result
     *
     * @param {GetOpenCampaignBatchTaskResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignBatchTaskResultResponse>} Promise resolving to the response
     */
    async getOpenCampaignBatchTaskResult(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_open_campaign_batch_task_result", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve eligible products not yet added to the Open Campaign
     *
     * @param {GetOpenCampaignNotAddedProductRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignNotAddedProductResponse>} Promise resolving to the response
     */
    async getOpenCampaignNotAddedProduct(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_open_campaign_not_added_product", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve all products in the Open Campaign along with performance data
     *
     * @param {GetOpenCampaignPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignPerformanceResponse>} Promise resolving to the response
     */
    async getOpenCampaignPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_open_campaign_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve products with suggestions to improve performance
     *
     * @param {GetOptimizationSuggestionProductRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOptimizationSuggestionProductResponse>} Promise resolving to the response
     */
    async getOptimizationSuggestionProduct(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_optimization_suggestion_product", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.item_list.period_start_time",
                "response.item_list.period_end_time",
            ],
        });
    }
    /**
     * Retrieve the latest date of AMS dashboard data metrics update.
     *
     * @param {GetPerformanceDataUpdateTimeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPerformanceDataUpdateTimeResponse>} Promise resolving to the response
     */
    async getPerformanceDataUpdateTime(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_performance_data_update_time", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve product performance of the shop.
     *
     * @param {GetProductPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductPerformanceResponse>} Promise resolving to the response
     */
    async getProductPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_product_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Returns top 200 recommended affiliates that can be added to a campaign
     *
     * @param {GetRecommendedAffiliateListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecommendedAffiliateListResponse>} Promise resolving to the response
     */
    async getRecommendedAffiliateList(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_recommended_affiliate_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve overall key metrics for all channels or specific channels.
     *
     * @param {GetShopPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopPerformanceResponse>} Promise resolving to the response
     */
    async getShopPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_shop_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve suggested rates for all eligible products
     *
     * @param {GetShopSuggestedRateRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopSuggestedRateResponse>} Promise resolving to the response
     */
    async getShopSuggestedRate(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_shop_suggested_rate", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Returns a list of products that can be added to a targeted campaign
     *
     * @param {GetTargetedCampaignAddableProductListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignAddableProductListResponse>} Promise resolving to the response
     */
    async getTargetedCampaignAddableProductList(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_targeted_campaign_addable_product_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve all current targeted campaigns created by the seller
     *
     * @param {GetTargetedCampaignListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignListResponse>} Promise resolving to the response
     */
    async getTargetedCampaignList(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_targeted_campaign_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.campaign_list.period_start_time",
                "response.campaign_list.period_end_time",
                "response.campaign_list.last_edit_time",
            ],
        });
    }
    /**
     * Retrieve a list of Targeted Campaigns and their performance data
     *
     * @param {GetTargetedCampaignPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignPerformanceResponse>} Promise resolving to the response
     */
    async getTargetedCampaignPerformance(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_targeted_campaign_performance", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * For each campaign, return: campaign basic info (name, status, promotion period, message), selected product list (with product name & ID), selected affiliate list (with affiliate names)
     *
     * @param {GetTargetedCampaignSettingsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignSettingsResponse>} Promise resolving to the response
     */
    async getTargetedCampaignSettings(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_targeted_campaign_settings", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.period_start_time",
                "response.period_end_time",
                "response.pending_terminated_time",
                "response.item_list.commission_protection_list.protection_period_end_time",
            ],
        });
    }
    /**
     * Retrieve the seller's AMS validation bill
     *
     * @param {GetValidationListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetValidationListResponse>} Promise resolving to the response
     */
    async getValidationList(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_validation_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve detailed information for a specific validation bill
     *
     * @param {GetValidationReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetValidationReportResponse>} Promise resolving to the response
     */
    async getValidationReport(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/get_validation_report", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieve affiliate information by affiliate id.
     *
     * @param {QueryAffiliateListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryAffiliateListResponse>} Promise resolving to the response
     */
    async queryAffiliateList(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/query_affiliate_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Remove the entire product list of Open Campaign. We will only return the general error that caused the whole task failure, without returning the specific error for each product in the v2.ams.get_open_campaign_batch_task_result API. If you want to get the result for each products, you can use v2.ams. batch_remove_products_open_campaign_setting by pagination manually, or check the product status by using the GET API after the task progress turn to 100%.
     *
     * @param {RemoveAllProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<RemoveAllProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    async removeAllProductsOpenCampaignSetting(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/remove_all_products_open_campaign_setting", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Change target campaign status to "terminated" to stop all affiliate promotion activity
     *
     * @param {TerminateTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<TerminateTargetedCampaignResponse>} Promise resolving to the response
     */
    async terminateTargetedCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/terminate_targeted_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Change auto-add toggle and default commission rate setting
     *
     * @param {UpdateAutoAddNewProductSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAutoAddNewProductSettingResponse>} Promise resolving to the response
     */
    async updateAutoAddNewProductSetting(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/update_auto_add_new_product_setting", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Edit campaign name, promotion period, message, and budget (if the shop is whitelisted) of target campaign
     *
     * @param {UpdateBasicInfoOfTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateBasicInfoOfTargetedCampaignResponse>} Promise resolving to the response
     */
    async updateBasicInfoOfTargetedCampaign(params, options) {
        return ShopeeFetch.fetch(this.config, "/ams/update_basic_info_of_targeted_campaign", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=ams.manager.js.map