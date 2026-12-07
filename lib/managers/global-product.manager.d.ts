import { AddGlobalItemRequest, AddGlobalItemResponse, AddGlobalModelRequest, AddGlobalModelResponse, CategoryRecommendRequest, CategoryRecommendResponse, CreatePublishTaskRequest, CreatePublishTaskResponse, DeleteGlobalItemRequest, DeleteGlobalItemResponse, DeleteGlobalModelRequest, DeleteGlobalModelResponse, GetAttributeTreeRequest, GetAttributeTreeResponse, GetBrandListRequest, GetBrandListResponse, GetCategoryRequest, GetCategoryResponse, GetGlobalItemIdRequest, GetGlobalItemIdResponse, GetGlobalItemInfoRequest, GetGlobalItemInfoResponse, GetGlobalItemLimitRequest, GetGlobalItemLimitResponse, GetGlobalItemListRequest, GetGlobalItemListResponse, GetGlobalModelListRequest, GetGlobalModelListResponse, GetLocalAdjustmentRateRequest, GetLocalAdjustmentRateResponse, GetPublishTaskResultRequest, GetPublishTaskResultResponse, GetPublishableShopRequest, GetPublishableShopResponse, GetPublishedListRequest, GetPublishedListResponse, GetRecommendAttributeRequest, GetRecommendAttributeResponse, GetShopPublishableStatusRequest, GetShopPublishableStatusResponse, GetSizeChartDetailRequest, GetSizeChartDetailResponse, GetSizeChartListRequest, GetSizeChartListResponse, GetVariationsRequest, GetVariationsResponse, InitTierVariationRequest, InitTierVariationResponse, SearchGlobalAttributeValueListRequest, SearchGlobalAttributeValueListResponse, SetSyncFieldRequest, SetSyncFieldResponse, SupportSizeChartRequest, SupportSizeChartResponse, UpdateGlobalItemRequest, UpdateGlobalItemResponse, UpdateGlobalModelRequest, UpdateGlobalModelResponse, UpdatePriceRequest, UpdatePriceResponse, UpdateSizeChartRequest, UpdateSizeChartResponse, UpdateStockRequest, UpdateStockResponse, UpdateTierVariationRequest, UpdateTierVariationResponse } from "../schemas/global-product.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class GlobalProductManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Add global item. Only for China mainland sellers using China Seller Centre(CNSC). More details in https://shopee.cn/cooperate/46/53/926.
     *
     * @param {AddGlobalItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddGlobalItemResponse>} Promise resolving to the response
     */
    addGlobalItem(params: AddGlobalItemRequest, options?: RequestOptions): Promise<AddGlobalItemResponse>;
    /**
     * Add global model. Only for China mainland sellers and Korean sellers.
     *
     * @param {AddGlobalModelRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddGlobalModelResponse>} Promise resolving to the response
     */
    addGlobalModel(params: AddGlobalModelRequest, options?: RequestOptions): Promise<AddGlobalModelResponse>;
    /**
     * Recommend category by item name. Only for China mainland sellers and Korean sellers.
     *
     * @param {CategoryRecommendRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CategoryRecommendResponse>} Promise resolving to the response
     */
    categoryRecommend(params: CategoryRecommendRequest, options?: RequestOptions): Promise<CategoryRecommendResponse>;
    /**
     * Create publish task for global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {CreatePublishTaskRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreatePublishTaskResponse>} Promise resolving to the response
     */
    createPublishTask(params: CreatePublishTaskRequest, options?: RequestOptions): Promise<CreatePublishTaskResponse>;
    /**
     * Delete global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {DeleteGlobalItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteGlobalItemResponse>} Promise resolving to the response
     */
    deleteGlobalItem(params: DeleteGlobalItemRequest, options?: RequestOptions): Promise<DeleteGlobalItemResponse>;
    /**
     * Delete global model. Only for China mainland sellers and Korean sellers.
     *
     * @param {DeleteGlobalModelRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteGlobalModelResponse>} Promise resolving to the response
     */
    deleteGlobalModel(params: DeleteGlobalModelRequest, options?: RequestOptions): Promise<DeleteGlobalModelResponse>;
    /**
     * Get the mtsku attribute trees for categories
     *
     * @param {GetAttributeTreeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAttributeTreeResponse>} Promise resolving to the response
     */
    getAttributeTree(params: GetAttributeTreeRequest, options?: RequestOptions): Promise<GetAttributeTreeResponse>;
    /**
     * Use this call to get a list of brand. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetBrandListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBrandListResponse>} Promise resolving to the response
     */
    getBrandList(params: GetBrandListRequest, options?: RequestOptions): Promise<GetBrandListResponse>;
    /**
     * Get global category. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCategoryResponse>} Promise resolving to the response
     */
    getCategory(params?: GetCategoryRequest, options?: RequestOptions): Promise<GetCategoryResponse>;
    /**
     * Get get_global_item_id by item_id. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetGlobalItemIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGlobalItemIdResponse>} Promise resolving to the response
     */
    getGlobalItemId(params: GetGlobalItemIdRequest, options?: RequestOptions): Promise<GetGlobalItemIdResponse>;
    /**
     * Get global item info.Only for China mainland sellers and Korean sellers.
     *
     * @param {GetGlobalItemInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGlobalItemInfoResponse>} Promise resolving to the response
     */
    getGlobalItemInfo(params: GetGlobalItemInfoRequest, options?: RequestOptions): Promise<GetGlobalItemInfoResponse>;
    /**
     * Get global item upload control.
     *
     * @param {GetGlobalItemLimitRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGlobalItemLimitResponse>} Promise resolving to the response
     */
    getGlobalItemLimit(params?: GetGlobalItemLimitRequest, options?: RequestOptions): Promise<GetGlobalItemLimitResponse>;
    /**
     * Get global item id list. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetGlobalItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGlobalItemListResponse>} Promise resolving to the response
     */
    getGlobalItemList(params: GetGlobalItemListRequest, options?: RequestOptions): Promise<GetGlobalItemListResponse>;
    /**
     * Get global model list. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetGlobalModelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetGlobalModelListResponse>} Promise resolving to the response
     */
    getGlobalModelList(params: GetGlobalModelListRequest, options?: RequestOptions): Promise<GetGlobalModelListResponse>;
    /**
     * Retrieves the adjustment rate that converts CB stock price into local-warehouse price for a specific shop.
     *
     * @param {GetLocalAdjustmentRateRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetLocalAdjustmentRateResponse>} Promise resolving to the response
     */
    getLocalAdjustmentRate(params: GetLocalAdjustmentRateRequest, options?: RequestOptions): Promise<GetLocalAdjustmentRateResponse>;
    /**
     * Get publish task result for global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetPublishTaskResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPublishTaskResultResponse>} Promise resolving to the response
     */
    getPublishTaskResult(params: GetPublishTaskResultRequest, options?: RequestOptions): Promise<GetPublishTaskResultResponse>;
    /**
     * Get publishable shop list for global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetPublishableShopRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPublishableShopResponse>} Promise resolving to the response
     */
    getPublishableShop(params: GetPublishableShopRequest, options?: RequestOptions): Promise<GetPublishableShopResponse>;
    /**
     * Get published item list of global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetPublishedListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPublishedListResponse>} Promise resolving to the response
     */
    getPublishedList(params: GetPublishedListRequest, options?: RequestOptions): Promise<GetPublishedListResponse>;
    /**
     * Get recommend attributes. Only for China mainland sellers and Korean sellers.
     *
     * @param {GetRecommendAttributeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecommendAttributeResponse>} Promise resolving to the response
     */
    getRecommendAttribute(params: GetRecommendAttributeRequest, options?: RequestOptions): Promise<GetRecommendAttributeResponse>;
    /**
     * Get publishable shop list for global item in pages.
     *
     * @param {GetShopPublishableStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopPublishableStatusResponse>} Promise resolving to the response
     */
    getShopPublishableStatus(params: GetShopPublishableStatusRequest, options?: RequestOptions): Promise<GetShopPublishableStatusResponse>;
    /**
     * Get new size chart detail
     *
     * @param {GetSizeChartDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSizeChartDetailResponse>} Promise resolving to the response
     */
    getSizeChartDetail(params: GetSizeChartDetailRequest, options?: RequestOptions): Promise<GetSizeChartDetailResponse>;
    /**
     * Get size chart list
     *
     * @param {GetSizeChartListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSizeChartListResponse>} Promise resolving to the response
     */
    getSizeChartList(params: GetSizeChartListRequest, options?: RequestOptions): Promise<GetSizeChartListResponse>;
    /**
     * Get the standardized tier variation defined by Shopee, which is currently a three-layer tree structure. The top layer is variations, the second layer is groups, groups are used to divide options, and the third layer is options.
     *
     * @param {GetVariationsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVariationsResponse>} Promise resolving to the response
     */
    getVariations(params: GetVariationsRequest, options?: RequestOptions): Promise<GetVariationsResponse>;
    /**
     * Only for China mainland sellers and Korean sellers. If you only define color, it is one tier, if you define color and size, it is two tier. Support two tier structures at most. This API can change no tier to one tier, no tier to two tier, one tier to two tier, two tier to one tier, one tier to no tier, two tier to no tier. Please create variants after an interval of 5 seconds after creating an item, as there may be a delay.
     *
     * @param {InitTierVariationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<InitTierVariationResponse>} Promise resolving to the response
     */
    initTierVariation(params: InitTierVariationRequest, options?: RequestOptions): Promise<InitTierVariationResponse>;
    /**
     * this api is for searching attribute value list for attribute with support_search_value flag
     *
     * @param {SearchGlobalAttributeValueListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SearchGlobalAttributeValueListResponse>} Promise resolving to the response
     */
    searchGlobalAttributeValueList(params: SearchGlobalAttributeValueListRequest, options?: RequestOptions): Promise<SearchGlobalAttributeValueListResponse>;
    /**
     * Set auto sync field. Only for China mainland sellers and Korean sellers.
     *
     * @param {SetSyncFieldRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetSyncFieldResponse>} Promise resolving to the response
     */
    setSyncField(params: SetSyncFieldRequest, options?: RequestOptions): Promise<SetSyncFieldResponse>;
    /**
     * Get category support size chart. Only for China mainland sellers and Korean sellers.
     *
     * @param {SupportSizeChartRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SupportSizeChartResponse>} Promise resolving to the response
     */
    supportSizeChart(params: SupportSizeChartRequest, options?: RequestOptions): Promise<SupportSizeChartResponse>;
    /**
     * Update global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {UpdateGlobalItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateGlobalItemResponse>} Promise resolving to the response
     */
    updateGlobalItem(params: UpdateGlobalItemRequest, options?: RequestOptions): Promise<UpdateGlobalItemResponse>;
    /**
     * Update global model. Only for China mainland sellers and Korean sellers.
     *
     * @param {UpdateGlobalModelRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateGlobalModelResponse>} Promise resolving to the response
     */
    updateGlobalModel(params: UpdateGlobalModelRequest, options?: RequestOptions): Promise<UpdateGlobalModelResponse>;
    /**
     * Update global price. Only for China mainland sellers and Korean sellers.
     *
     * @param {UpdatePriceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdatePriceResponse>} Promise resolving to the response
     */
    updatePrice(params: UpdatePriceRequest, options?: RequestOptions): Promise<UpdatePriceResponse>;
    /**
     * Update size chart for global item. Only for China mainland sellers and Korean sellers.
     *
     * @param {UpdateSizeChartRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateSizeChartResponse>} Promise resolving to the response
     */
    updateSizeChart(params: UpdateSizeChartRequest, options?: RequestOptions): Promise<UpdateSizeChartResponse>;
    /**
     * Update global stock. Only for China mainland sellers and Korean sellers.
     *
     * @param {UpdateStockRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateStockResponse>} Promise resolving to the response
     */
    updateStock(params: UpdateStockRequest, options?: RequestOptions): Promise<UpdateStockResponse>;
    /**
     * Update global product tier variation. Only for China mainland sellers and Korean sellers.This api can only be used without changing the tier structure, you can add options, delete options, and update the option image by this api.
     *
     * @param {UpdateTierVariationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateTierVariationResponse>} Promise resolving to the response
     */
    updateTierVariation(params: UpdateTierVariationRequest, options?: RequestOptions): Promise<UpdateTierVariationResponse>;
}
