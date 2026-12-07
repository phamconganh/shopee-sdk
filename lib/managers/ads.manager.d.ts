import { CheckCreateGmsProductCampaignEligibilityRequest, CheckCreateGmsProductCampaignEligibilityResponse, CreateAutoProductAdsRequest, CreateAutoProductAdsResponse, CreateGmsProductCampaignRequest, CreateGmsProductCampaignResponse, CreateManualProductAdsRequest, CreateManualProductAdsResponse, EditAutoProductAdsRequest, EditAutoProductAdsResponse, EditGmsItemProductCampaignRequest, EditGmsItemProductCampaignResponse, EditGmsProductCampaignRequest, EditGmsProductCampaignResponse, EditManualProductAdKeywordsRequest, EditManualProductAdKeywordsResponse, EditManualProductAdsRequest, EditManualProductAdsResponse, GetAdsFacilShopRateRequest, GetAdsFacilShopRateResponse, GetAllCpcAdsDailyPerformanceRequest, GetAllCpcAdsDailyPerformanceResponse, GetAllCpcAdsHourlyPerformanceRequest, GetAllCpcAdsHourlyPerformanceResponse, GetCreateProductAdBudgetSuggestionRequest, GetCreateProductAdBudgetSuggestionResponse, GetGmsCampaignPerformanceRequest, GetGmsCampaignPerformanceResponse, GetGmsItemPerformanceRequest, GetGmsItemPerformanceResponse, GetProductCampaignDailyPerformanceRequest, GetProductCampaignDailyPerformanceResponse, GetProductCampaignHourlyPerformanceRequest, GetProductCampaignHourlyPerformanceResponse, GetProductLevelCampaignIdListRequest, GetProductLevelCampaignIdListResponse, GetProductLevelCampaignSettingInfoRequest, GetProductLevelCampaignSettingInfoResponse, GetProductRecommendedRoiTargetRequest, GetProductRecommendedRoiTargetResponse, GetRecommendedItemListRequest, GetRecommendedItemListResponse, GetRecommendedKeywordListRequest, GetRecommendedKeywordListResponse, GetShopToggleInfoRequest, GetShopToggleInfoResponse, GetTotalBalanceRequest, GetTotalBalanceResponse, ListGmsUserDeletedItemRequest, ListGmsUserDeletedItemResponse } from "../schemas/ads.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class AdsManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Check the seller's eligibility in creating a GMS campaign
     *
     * @param {CheckCreateGmsProductCampaignEligibilityRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CheckCreateGmsProductCampaignEligibilityResponse>} Promise resolving to the response
     */
    checkCreateGmsProductCampaignEligibility(params?: CheckCreateGmsProductCampaignEligibilityRequest, options?: RequestOptions): Promise<CheckCreateGmsProductCampaignEligibilityResponse>;
    /**
     * Use this API to create Auto Product Ads
     *
     * @param {CreateAutoProductAdsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateAutoProductAdsResponse>} Promise resolving to the response
     */
    createAutoProductAds(params: CreateAutoProductAdsRequest, options?: RequestOptions): Promise<CreateAutoProductAdsResponse>;
    /**
     * Create a GMS campaign
     *
     * @param {CreateGmsProductCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateGmsProductCampaignResponse>} Promise resolving to the response
     */
    createGmsProductCampaign(params: CreateGmsProductCampaignRequest, options?: RequestOptions): Promise<CreateGmsProductCampaignResponse>;
    /**
     * Use this API to create Manual Selection Product Ads
     *
     * @param {CreateManualProductAdsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateManualProductAdsResponse>} Promise resolving to the response
     */
    createManualProductAds(params: CreateManualProductAdsRequest, options?: RequestOptions): Promise<CreateManualProductAdsResponse>;
    /**
     * Use this API to edit Auto Product Ads
     *
     * @param {EditAutoProductAdsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditAutoProductAdsResponse>} Promise resolving to the response
     */
    editAutoProductAds(params: EditAutoProductAdsRequest, options?: RequestOptions): Promise<EditAutoProductAdsResponse>;
    /**
     * Add/remove items to/from the GMS Campaign
     *
     * @param {EditGmsItemProductCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditGmsItemProductCampaignResponse>} Promise resolving to the response
     */
    editGmsItemProductCampaign(params: EditGmsItemProductCampaignRequest, options?: RequestOptions): Promise<EditGmsItemProductCampaignResponse>;
    /**
     * Edit a GMS campaign
     *
     * @param {EditGmsProductCampaignRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditGmsProductCampaignResponse>} Promise resolving to the response
     */
    editGmsProductCampaign(params: EditGmsProductCampaignRequest, options?: RequestOptions): Promise<EditGmsProductCampaignResponse>;
    /**
     * Use this API to edit Manual Selection Product Ad Keywords
     *
     * @param {EditManualProductAdKeywordsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditManualProductAdKeywordsResponse>} Promise resolving to the response
     */
    editManualProductAdKeywords(params: EditManualProductAdKeywordsRequest, options?: RequestOptions): Promise<EditManualProductAdKeywordsResponse>;
    /**
     * Use this API to edit Manual Selection Product Ads
     *
     * @param {EditManualProductAdsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EditManualProductAdsResponse>} Promise resolving to the response
     */
    editManualProductAds(params: EditManualProductAdsRequest, options?: RequestOptions): Promise<EditManualProductAdsResponse>;
    /**
     * Get shop rate for Ads Facil Program
     *
     * @param {GetAdsFacilShopRateRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAdsFacilShopRateResponse>} Promise resolving to the response
     */
    getAdsFacilShopRate(params?: GetAdsFacilShopRateRequest, options?: RequestOptions): Promise<GetAdsFacilShopRateResponse>;
    /**
     * Use this API to get Shop level CPC ads multiple-days daily performance.
     *
     * @param {GetAllCpcAdsDailyPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAllCpcAdsDailyPerformanceResponse>} Promise resolving to the response
     */
    getAllCpcAdsDailyPerformance(params: GetAllCpcAdsDailyPerformanceRequest, options?: RequestOptions): Promise<GetAllCpcAdsDailyPerformanceResponse>;
    /**
     * Use this API to get Shop level CPC ads single-date hourly performance.
     *
     * @param {GetAllCpcAdsHourlyPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAllCpcAdsHourlyPerformanceResponse>} Promise resolving to the response
     */
    getAllCpcAdsHourlyPerformance(params: GetAllCpcAdsHourlyPerformanceRequest, options?: RequestOptions): Promise<GetAllCpcAdsHourlyPerformanceResponse>;
    /**
     * Call this API to get budget suggestion for product ads creation
     *
     * @param {GetCreateProductAdBudgetSuggestionRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCreateProductAdBudgetSuggestionResponse>} Promise resolving to the response
     */
    getCreateProductAdBudgetSuggestion(params: GetCreateProductAdBudgetSuggestionRequest, options?: RequestOptions): Promise<GetCreateProductAdBudgetSuggestionResponse>;
    /**
     * Get GMS Campaign performance
     *
     * @param {GetGmsCampaignPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGmsCampaignPerformanceResponse>} Promise resolving to the response
     */
    getGmsCampaignPerformance(params: GetGmsCampaignPerformanceRequest, options?: RequestOptions): Promise<GetGmsCampaignPerformanceResponse>;
    /**
     * Get GMS Item performance
     * 1. The response returned is sorted by item_id
     * 2. Only items with performance will be returned
     *
     * @param {GetGmsItemPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGmsItemPerformanceResponse>} Promise resolving to the response
     */
    getGmsItemPerformance(params: GetGmsItemPerformanceRequest, options?: RequestOptions): Promise<GetGmsItemPerformanceResponse>;
    /**
     * Use this API to get Product level ads multiple-days daily performance.
     *
     * @param {GetProductCampaignDailyPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductCampaignDailyPerformanceResponse>} Promise resolving to the response
     */
    getProductCampaignDailyPerformance(params: GetProductCampaignDailyPerformanceRequest, options?: RequestOptions): Promise<GetProductCampaignDailyPerformanceResponse>;
    /**
     * Use this API to get Product level ads single-day hourly performance.
     *
     * @param {GetProductCampaignHourlyPerformanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductCampaignHourlyPerformanceResponse>} Promise resolving to the response
     */
    getProductCampaignHourlyPerformance(params: GetProductCampaignHourlyPerformanceRequest, options?: RequestOptions): Promise<GetProductCampaignHourlyPerformanceResponse>;
    /**
     * Call this API to fetch all the product campaign ids displayed on advertiser platform under a specific Shop
     *
     * @param {GetProductLevelCampaignIdListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductLevelCampaignIdListResponse>} Promise resolving to the response
     */
    getProductLevelCampaignIdList(params?: GetProductLevelCampaignIdListRequest, options?: RequestOptions): Promise<GetProductLevelCampaignIdListResponse>;
    /**
     * Call this API to fetch all the campaign setting info under this Shop.
     *
     * @param {GetProductLevelCampaignSettingInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductLevelCampaignSettingInfoResponse>} Promise resolving to the response
     */
    getProductLevelCampaignSettingInfo(params: GetProductLevelCampaignSettingInfoRequest, options?: RequestOptions): Promise<GetProductLevelCampaignSettingInfoResponse>;
    /**
     * Get Product Recommended ROI Target
     *
     * @param {GetProductRecommendedRoiTargetRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductRecommendedRoiTargetResponse>} Promise resolving to the response
     */
    getProductRecommendedRoiTarget(params: GetProductRecommendedRoiTargetRequest, options?: RequestOptions): Promise<GetProductRecommendedRoiTargetResponse>;
    /**
     * Use this API to get the list of recommended SKU (Shop level) with the corresponding tag, i.e top search/best selling/best ROI tag.
     *
     * @param {GetRecommendedItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecommendedItemListResponse>} Promise resolving to the response
     */
    getRecommendedItemList(params?: GetRecommendedItemListRequest, options?: RequestOptions): Promise<GetRecommendedItemListResponse>;
    /**
     * Use this API to get the list of Recommended keywords by item and optionally a search keyword
     *
     * @param {GetRecommendedKeywordListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecommendedKeywordListResponse>} Promise resolving to the response
     */
    getRecommendedKeywordList(params: GetRecommendedKeywordListRequest, options?: RequestOptions): Promise<GetRecommendedKeywordListResponse>;
    /**
     * Use this API to get Shop level info - i.e. seller's toggle status is on/off
     *
     * @param {GetShopToggleInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopToggleInfoResponse>} Promise resolving to the response
     */
    getShopToggleInfo(params?: GetShopToggleInfoRequest, options?: RequestOptions): Promise<GetShopToggleInfoResponse>;
    /**
     * Use this API to return the seller's Real-time total balance of their ads credit including the paid credits and free credits.
     *
     * @param {GetTotalBalanceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTotalBalanceResponse>} Promise resolving to the response
     */
    getTotalBalance(params?: GetTotalBalanceRequest, options?: RequestOptions): Promise<GetTotalBalanceResponse>;
    /**
     * List GMS items that have been removed from the Campaign by seller
     *
     * @param {ListGmsUserDeletedItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ListGmsUserDeletedItemResponse>} Promise resolving to the response
     */
    listGmsUserDeletedItem(params?: ListGmsUserDeletedItemRequest, options?: RequestOptions): Promise<ListGmsUserDeletedItemResponse>;
}
