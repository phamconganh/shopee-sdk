import { AddAllProductsToOpenCampaignRequest, AddAllProductsToOpenCampaignResponse, BatchAddProductsToOpenCampaignRequest, BatchAddProductsToOpenCampaignResponse, BatchEditProductsOpenCampaignSettingRequest, BatchEditProductsOpenCampaignSettingResponse, BatchGetProductsSuggestedRateRequest, BatchGetProductsSuggestedRateResponse, BatchRemoveProductsOpenCampaignSettingRequest, BatchRemoveProductsOpenCampaignSettingResponse, CreateNewTargetedCampaignRequest, CreateNewTargetedCampaignResponse, EditAffiliateListOfTargetedCampaignRequest, EditAffiliateListOfTargetedCampaignResponse, EditAllProductsOpenCampaignSettingRequest, EditAllProductsOpenCampaignSettingResponse, EditProductListOfTargetedCampaignRequest, EditProductListOfTargetedCampaignResponse, GetAffiliatePerformanceRequest, GetAffiliatePerformanceResponse, GetAutoAddNewProductToggleStatusRequest, GetAutoAddNewProductToggleStatusResponse, GetCampaignKeyMetricsPerformanceRequest, GetCampaignKeyMetricsPerformanceResponse, GetContentPerformanceRequest, GetContentPerformanceResponse, GetConversionReportRequest, GetConversionReportResponse, GetManagedAffiliateListRequest, GetManagedAffiliateListResponse, GetOpenCampaignAddedProductRequest, GetOpenCampaignAddedProductResponse, GetOpenCampaignBatchTaskResultRequest, GetOpenCampaignBatchTaskResultResponse, GetOpenCampaignNotAddedProductRequest, GetOpenCampaignNotAddedProductResponse, GetOpenCampaignPerformanceRequest, GetOpenCampaignPerformanceResponse, GetOptimizationSuggestionProductRequest, GetOptimizationSuggestionProductResponse, GetPerformanceDataUpdateTimeRequest, GetPerformanceDataUpdateTimeResponse, GetProductPerformanceRequest, GetProductPerformanceResponse, GetRecommendedAffiliateListRequest, GetRecommendedAffiliateListResponse, GetShopPerformanceRequest, GetShopPerformanceResponse, GetShopSuggestedRateRequest, GetShopSuggestedRateResponse, GetTargetedCampaignAddableProductListRequest, GetTargetedCampaignAddableProductListResponse, GetTargetedCampaignListRequest, GetTargetedCampaignListResponse, GetTargetedCampaignPerformanceRequest, GetTargetedCampaignPerformanceResponse, GetTargetedCampaignSettingsRequest, GetTargetedCampaignSettingsResponse, GetValidationListRequest, GetValidationListResponse, GetValidationReportRequest, GetValidationReportResponse, QueryAffiliateListRequest, QueryAffiliateListResponse, RemoveAllProductsOpenCampaignSettingRequest, RemoveAllProductsOpenCampaignSettingResponse, TerminateTargetedCampaignRequest, TerminateTargetedCampaignResponse, UpdateAutoAddNewProductSettingRequest, UpdateAutoAddNewProductSettingResponse, UpdateBasicInfoOfTargetedCampaignRequest, UpdateBasicInfoOfTargetedCampaignResponse } from "../schemas/ams.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class AmsManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Add all eligible products into the Open Campaign. We will only return the general error that caused the whole task failure, without returning the specific error for each product in the v2.ams.get_open_campaign_batch_task_result API. If you want to get the result for each products, you can use v2.ams.batch_add_products_to_open_campaign by pagination manually, or check the product status by using the GET API after the task progress turn to 100%.
     *
     * @param {AddAllProductsToOpenCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAllProductsToOpenCampaignResponse>} Promise resolving to the response
     */
    addAllProductsToOpenCampaign(params: AddAllProductsToOpenCampaignRequest, options?: RequestOptions): Promise<AddAllProductsToOpenCampaignResponse>;
    /**
     * Batch add products to the Open Campaign for a given list of product IDs
     *
     * @param {BatchAddProductsToOpenCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchAddProductsToOpenCampaignResponse>} Promise resolving to the response
     */
    batchAddProductsToOpenCampaign(params: BatchAddProductsToOpenCampaignRequest, options?: RequestOptions): Promise<BatchAddProductsToOpenCampaignResponse>;
    /**
     * Batch update open campaign settings for a given list of product IDs
     *
     * @param {BatchEditProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchEditProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    batchEditProductsOpenCampaignSetting(params: BatchEditProductsOpenCampaignSettingRequest, options?: RequestOptions): Promise<BatchEditProductsOpenCampaignSettingResponse>;
    /**
     * Fetch suggested rates for a given list of product IDs
     *
     * @param {BatchGetProductsSuggestedRateRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchGetProductsSuggestedRateResponse>} Promise resolving to the response
     */
    batchGetProductsSuggestedRate(params: BatchGetProductsSuggestedRateRequest, options?: RequestOptions): Promise<BatchGetProductsSuggestedRateResponse>;
    /**
     * Batch update products from Open Campaign for a given list of product IDs
     *
     * @param {BatchRemoveProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchRemoveProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    batchRemoveProductsOpenCampaignSetting(params: BatchRemoveProductsOpenCampaignSettingRequest, options?: RequestOptions): Promise<BatchRemoveProductsOpenCampaignSettingResponse>;
    /**
     * Create a new campaign with custom product & affiliate selections, and basic info filling.
     *
     * @param {CreateNewTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateNewTargetedCampaignResponse>} Promise resolving to the response
     */
    createNewTargetedCampaign(params: CreateNewTargetedCampaignRequest, options?: RequestOptions): Promise<CreateNewTargetedCampaignResponse>;
    /**
     * Modify the selected affiliate list in an existing target campaign
     *
     * @param {EditAffiliateListOfTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditAffiliateListOfTargetedCampaignResponse>} Promise resolving to the response
     */
    editAffiliateListOfTargetedCampaign(params: EditAffiliateListOfTargetedCampaignRequest, options?: RequestOptions): Promise<EditAffiliateListOfTargetedCampaignResponse>;
    /**
     * Update for all products in the Open Campaign. We will only return the general error that caused the whole task failure, without returning the specific error for each product in the v2.ams.get_open_campaign_batch_task_result API. If you want to get the result for each products, you can use v2.ams.batch_edit_products_open_campaign_setting by pagination manually, or check the product status by using the GET API after the task progress turn to 100%.
     *
     * @param {EditAllProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditAllProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    editAllProductsOpenCampaignSetting(params?: EditAllProductsOpenCampaignSettingRequest, options?: RequestOptions): Promise<EditAllProductsOpenCampaignSettingResponse>;
    /**
     * Modify the selected product list in an existing target campaign
     *
     * @param {EditProductListOfTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditProductListOfTargetedCampaignResponse>} Promise resolving to the response
     */
    editProductListOfTargetedCampaign(params: EditProductListOfTargetedCampaignRequest, options?: RequestOptions): Promise<EditProductListOfTargetedCampaignResponse>;
    /**
     * Retrieve affiliate performance of the shop.
     *
     * @param {GetAffiliatePerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAffiliatePerformanceResponse>} Promise resolving to the response
     */
    getAffiliatePerformance(params: GetAffiliatePerformanceRequest, options?: RequestOptions): Promise<GetAffiliatePerformanceResponse>;
    /**
     * Check if auto-add new product is currently enabled
     *
     * @param {GetAutoAddNewProductToggleStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAutoAddNewProductToggleStatusResponse>} Promise resolving to the response
     */
    getAutoAddNewProductToggleStatus(params?: GetAutoAddNewProductToggleStatusRequest, options?: RequestOptions): Promise<GetAutoAddNewProductToggleStatusResponse>;
    /**
     * Retrieve key metrics for Open and Targeted campaigns
     *
     * @param {GetCampaignKeyMetricsPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCampaignKeyMetricsPerformanceResponse>} Promise resolving to the response
     */
    getCampaignKeyMetricsPerformance(params: GetCampaignKeyMetricsPerformanceRequest, options?: RequestOptions): Promise<GetCampaignKeyMetricsPerformanceResponse>;
    /**
     * Retrieve content performance of the shop
     *
     * @param {GetContentPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetContentPerformanceResponse>} Promise resolving to the response
     */
    getContentPerformance(params: GetContentPerformanceRequest, options?: RequestOptions): Promise<GetContentPerformanceResponse>;
    /**
     * Retrieve the shop's conversion report with details about each order, item, affiliate, campaign.You can filter results using one or multiple time ranges, and the final result will be the intersection of these ranges. Due to data volume limitations, the maximum queryable time span is three months, etc.Maximum data can be viewed is 500 pages, please export data for more details.
     *
     * @param {GetConversionReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetConversionReportResponse>} Promise resolving to the response
     */
    getConversionReport(params: GetConversionReportRequest, options?: RequestOptions): Promise<GetConversionReportResponse>;
    /**
     * Returns affiliates that are saved to managed affiliate list
     *
     * @param {GetManagedAffiliateListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetManagedAffiliateListResponse>} Promise resolving to the response
     */
    getManagedAffiliateList(params: GetManagedAffiliateListRequest, options?: RequestOptions): Promise<GetManagedAffiliateListResponse>;
    /**
     * Retrieve all products currently in the Open Campaign, including campaign status, commission rate, and promotion period
     *
     * @param {GetOpenCampaignAddedProductRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignAddedProductResponse>} Promise resolving to the response
     */
    getOpenCampaignAddedProduct(params: GetOpenCampaignAddedProductRequest, options?: RequestOptions): Promise<GetOpenCampaignAddedProductResponse>;
    /**
     * Get open campaign batch task result
     *
     * @param {GetOpenCampaignBatchTaskResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignBatchTaskResultResponse>} Promise resolving to the response
     */
    getOpenCampaignBatchTaskResult(params: GetOpenCampaignBatchTaskResultRequest, options?: RequestOptions): Promise<GetOpenCampaignBatchTaskResultResponse>;
    /**
     * Retrieve eligible products not yet added to the Open Campaign
     *
     * @param {GetOpenCampaignNotAddedProductRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignNotAddedProductResponse>} Promise resolving to the response
     */
    getOpenCampaignNotAddedProduct(params: GetOpenCampaignNotAddedProductRequest, options?: RequestOptions): Promise<GetOpenCampaignNotAddedProductResponse>;
    /**
     * Retrieve all products in the Open Campaign along with performance data
     *
     * @param {GetOpenCampaignPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOpenCampaignPerformanceResponse>} Promise resolving to the response
     */
    getOpenCampaignPerformance(params: GetOpenCampaignPerformanceRequest, options?: RequestOptions): Promise<GetOpenCampaignPerformanceResponse>;
    /**
     * Retrieve products with suggestions to improve performance
     *
     * @param {GetOptimizationSuggestionProductRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetOptimizationSuggestionProductResponse>} Promise resolving to the response
     */
    getOptimizationSuggestionProduct(params: GetOptimizationSuggestionProductRequest, options?: RequestOptions): Promise<GetOptimizationSuggestionProductResponse>;
    /**
     * Retrieve the latest date of AMS dashboard data metrics update.
     *
     * @param {GetPerformanceDataUpdateTimeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPerformanceDataUpdateTimeResponse>} Promise resolving to the response
     */
    getPerformanceDataUpdateTime(params: GetPerformanceDataUpdateTimeRequest, options?: RequestOptions): Promise<GetPerformanceDataUpdateTimeResponse>;
    /**
     * Retrieve product performance of the shop.
     *
     * @param {GetProductPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductPerformanceResponse>} Promise resolving to the response
     */
    getProductPerformance(params: GetProductPerformanceRequest, options?: RequestOptions): Promise<GetProductPerformanceResponse>;
    /**
     * Returns top 200 recommended affiliates that can be added to a campaign
     *
     * @param {GetRecommendedAffiliateListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecommendedAffiliateListResponse>} Promise resolving to the response
     */
    getRecommendedAffiliateList(params: GetRecommendedAffiliateListRequest, options?: RequestOptions): Promise<GetRecommendedAffiliateListResponse>;
    /**
     * Retrieve overall key metrics for all channels or specific channels.
     *
     * @param {GetShopPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopPerformanceResponse>} Promise resolving to the response
     */
    getShopPerformance(params: GetShopPerformanceRequest, options?: RequestOptions): Promise<GetShopPerformanceResponse>;
    /**
     * Retrieve suggested rates for all eligible products
     *
     * @param {GetShopSuggestedRateRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopSuggestedRateResponse>} Promise resolving to the response
     */
    getShopSuggestedRate(params?: GetShopSuggestedRateRequest, options?: RequestOptions): Promise<GetShopSuggestedRateResponse>;
    /**
     * Returns a list of products that can be added to a targeted campaign
     *
     * @param {GetTargetedCampaignAddableProductListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignAddableProductListResponse>} Promise resolving to the response
     */
    getTargetedCampaignAddableProductList(params: GetTargetedCampaignAddableProductListRequest, options?: RequestOptions): Promise<GetTargetedCampaignAddableProductListResponse>;
    /**
     * Retrieve all current targeted campaigns created by the seller
     *
     * @param {GetTargetedCampaignListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignListResponse>} Promise resolving to the response
     */
    getTargetedCampaignList(params: GetTargetedCampaignListRequest, options?: RequestOptions): Promise<GetTargetedCampaignListResponse>;
    /**
     * Retrieve a list of Targeted Campaigns and their performance data
     *
     * @param {GetTargetedCampaignPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignPerformanceResponse>} Promise resolving to the response
     */
    getTargetedCampaignPerformance(params: GetTargetedCampaignPerformanceRequest, options?: RequestOptions): Promise<GetTargetedCampaignPerformanceResponse>;
    /**
     * For each campaign, return: campaign basic info (name, status, promotion period, message), selected product list (with product name & ID), selected affiliate list (with affiliate names)
     *
     * @param {GetTargetedCampaignSettingsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTargetedCampaignSettingsResponse>} Promise resolving to the response
     */
    getTargetedCampaignSettings(params: GetTargetedCampaignSettingsRequest, options?: RequestOptions): Promise<GetTargetedCampaignSettingsResponse>;
    /**
     * Retrieve the seller's AMS validation bill
     *
     * @param {GetValidationListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetValidationListResponse>} Promise resolving to the response
     */
    getValidationList(params?: GetValidationListRequest, options?: RequestOptions): Promise<GetValidationListResponse>;
    /**
     * Retrieve detailed information for a specific validation bill
     *
     * @param {GetValidationReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetValidationReportResponse>} Promise resolving to the response
     */
    getValidationReport(params: GetValidationReportRequest, options?: RequestOptions): Promise<GetValidationReportResponse>;
    /**
     * Retrieve affiliate information by affiliate id.
     *
     * @param {QueryAffiliateListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryAffiliateListResponse>} Promise resolving to the response
     */
    queryAffiliateList(params: QueryAffiliateListRequest, options?: RequestOptions): Promise<QueryAffiliateListResponse>;
    /**
     * Remove the entire product list of Open Campaign. We will only return the general error that caused the whole task failure, without returning the specific error for each product in the v2.ams.get_open_campaign_batch_task_result API. If you want to get the result for each products, you can use v2.ams. batch_remove_products_open_campaign_setting by pagination manually, or check the product status by using the GET API after the task progress turn to 100%.
     *
     * @param {RemoveAllProductsOpenCampaignSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<RemoveAllProductsOpenCampaignSettingResponse>} Promise resolving to the response
     */
    removeAllProductsOpenCampaignSetting(params?: RemoveAllProductsOpenCampaignSettingRequest, options?: RequestOptions): Promise<RemoveAllProductsOpenCampaignSettingResponse>;
    /**
     * Change target campaign status to "terminated" to stop all affiliate promotion activity
     *
     * @param {TerminateTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<TerminateTargetedCampaignResponse>} Promise resolving to the response
     */
    terminateTargetedCampaign(params: TerminateTargetedCampaignRequest, options?: RequestOptions): Promise<TerminateTargetedCampaignResponse>;
    /**
     * Change auto-add toggle and default commission rate setting
     *
     * @param {UpdateAutoAddNewProductSettingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAutoAddNewProductSettingResponse>} Promise resolving to the response
     */
    updateAutoAddNewProductSetting(params: UpdateAutoAddNewProductSettingRequest, options?: RequestOptions): Promise<UpdateAutoAddNewProductSettingResponse>;
    /**
     * Edit campaign name, promotion period, message, and budget (if the shop is whitelisted) of target campaign
     *
     * @param {UpdateBasicInfoOfTargetedCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateBasicInfoOfTargetedCampaignResponse>} Promise resolving to the response
     */
    updateBasicInfoOfTargetedCampaign(params: UpdateBasicInfoOfTargetedCampaignRequest, options?: RequestOptions): Promise<UpdateBasicInfoOfTargetedCampaignResponse>;
}
