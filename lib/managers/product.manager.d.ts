import { AddItemRequest, AddItemResponse, AddKitItemRequest, AddKitItemResponse, AddModelRequest, AddModelResponse, BatchAddItemRequest, BatchAddItemResponse, BatchPublishItemToOutletShopRequest, BatchPublishItemToOutletShopResponse, BatchUpdateOutletPriceRequest, BatchUpdateOutletPriceResponse, BatchUpdateOutletStockRequest, BatchUpdateOutletStockResponse, BoostItemRequest, BoostItemResponse, CategoryRecommendRequest, CategoryRecommendResponse, DeleteItemRequest, DeleteItemResponse, DeleteModelRequest, DeleteModelResponse, GenerateKitImageRequest, GenerateKitImageResponse, GetAitemByPitemIdRequest, GetAitemByPitemIdResponse, GetAllVehicleListRequest, GetAllVehicleListResponse, GetAttributeTreeRequest, GetAttributeTreeResponse, GetBatchTaskResultRequest, GetBatchTaskResultResponse, GetBoostedListRequest, GetBoostedListResponse, GetBrandListRequest, GetBrandListResponse, GetCategoryRequest, GetCategoryResponse, GetCommentRequest, GetCommentResponse, GetDirectItemListRequest, GetDirectItemListResponse, GetDirectShopRecommendedPriceRequest, GetDirectShopRecommendedPriceResponse, GetItemBaseInfoRequest, GetItemBaseInfoResponse, GetItemContentDiagnosisResultRequest, GetItemContentDiagnosisResultResponse, GetItemExtraInfoRequest, GetItemExtraInfoResponse, GetItemLimitRequest, GetItemLimitResponse, GetItemListRequest, GetItemListResponse, GetItemListByContentDiagnosisRequest, GetItemListByContentDiagnosisResponse, GetItemPromotionRequest, GetItemPromotionResponse, GetItemTenureInfoRequest, GetItemTenureInfoResponse, GetItemViolationInfoRequest, GetItemViolationInfoResponse, GetKitItemInfoRequest, GetKitItemInfoResponse, GetKitItemLimitRequest, GetKitItemLimitResponse, GetMainItemListRequest, GetMainItemListResponse, GetMartItemByOutletItemIdRequest, GetMartItemByOutletItemIdResponse, GetMartItemMappingByIdRequest, GetMartItemMappingByIdResponse, GetModelListRequest, GetModelListResponse, GetProductCertificationRuleRequest, GetProductCertificationRuleResponse, GetRecommendAttributeRequest, GetRecommendAttributeResponse, GetSizeChartDetailRequest, GetSizeChartDetailResponse, GetSizeChartListRequest, GetSizeChartListResponse, GetSspDetailRequest, GetSspDetailResponse, GetSspRecommendationRequest, GetSspRecommendationResponse, GetVariationsRequest, GetVariationsResponse, GetVehicleListByCompatibilityDetailRequest, GetVehicleListByCompatibilityDetailResponse, GetWeightRecommendationRequest, GetWeightRecommendationResponse, InitTierVariationRequest, InitTierVariationResponse, LinkItemToSspRequest, LinkItemToSspResponse, PublishItemToOutletShopRequest, PublishItemToOutletShopResponse, RegisterBrandRequest, RegisterBrandResponse, ReplyCommentRequest, ReplyCommentResponse, SearchAttributeValueListRequest, SearchAttributeValueListResponse, SearchItemRequest, SearchItemResponse, SearchSspListRequest, SearchSspListResponse, SearchUnpackagedModelListRequest, SearchUnpackagedModelListResponse, SetItemTenureInfoRequest, SetItemTenureInfoResponse, UnlinkItemFromSspRequest, UnlinkItemFromSspResponse, UnlistItemRequest, UnlistItemResponse, UpdateItemRequest, UpdateItemResponse, UpdateKitItemRequest, UpdateKitItemResponse, UpdateModelRequest, UpdateModelResponse, UpdatePriceRequest, UpdatePriceResponse, UpdateSipItemPriceRequest, UpdateSipItemPriceResponse, UpdateStockRequest, UpdateStockResponse, UpdateTierVariationRequest, UpdateTierVariationResponse } from "../schemas/product.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class ProductManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Add a new item.
     *
     * @param {AddItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddItemResponse>} Promise resolving to the response
     */
    addItem(params: AddItemRequest, options?: RequestOptions): Promise<AddItemResponse>;
    /**
     * Create the kit item by selecting multiple items and setting main component and quantity per kit.
     *
     * @param {AddKitItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddKitItemResponse>} Promise resolving to the response
     */
    addKitItem(params: AddKitItemRequest, options?: RequestOptions): Promise<AddKitItemResponse>;
    /**
     * Add model. More detail please check: https://open.shopee.com/developer-guide/219
     *
     * @param {AddModelRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddModelResponse>} Promise resolving to the response
     */
    addModel(params: AddModelRequest, options?: RequestOptions): Promise<AddModelResponse>;
    /**
     * Create asynchronous task to batch add item
     *
     * @param {BatchAddItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchAddItemResponse>} Promise resolving to the response
     */
    batchAddItem(params: BatchAddItemRequest, options?: RequestOptions): Promise<BatchAddItemResponse>;
    /**
     * Create asynchronous task to batch publish outlet item
     *
     * @param {BatchPublishItemToOutletShopRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchPublishItemToOutletShopResponse>} Promise resolving to the response
     */
    batchPublishItemToOutletShop(params: BatchPublishItemToOutletShopRequest, options?: RequestOptions): Promise<BatchPublishItemToOutletShopResponse>;
    /**
     * Create asynchronous task to batch update outlet item's price
     *
     * @param {BatchUpdateOutletPriceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchUpdateOutletPriceResponse>} Promise resolving to the response
     */
    batchUpdateOutletPrice(params: BatchUpdateOutletPriceRequest, options?: RequestOptions): Promise<BatchUpdateOutletPriceResponse>;
    /**
     * Create asynchronous task to batch update outlet stock
     *
     * @param {BatchUpdateOutletStockRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BatchUpdateOutletStockResponse>} Promise resolving to the response
     */
    batchUpdateOutletStock(params: BatchUpdateOutletStockRequest, options?: RequestOptions): Promise<BatchUpdateOutletStockResponse>;
    /**
     * Boost item.
     *
     * @param {BoostItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BoostItemResponse>} Promise resolving to the response
     */
    boostItem(params: BoostItemRequest, options?: RequestOptions): Promise<BoostItemResponse>;
    /**
     * Recommend category by item name.
     *
     * @param {CategoryRecommendRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CategoryRecommendResponse>} Promise resolving to the response
     */
    categoryRecommend(params: CategoryRecommendRequest, options?: RequestOptions): Promise<CategoryRecommendResponse>;
    /**
     * Use this call to delete a product item.
     *
     * @param {DeleteItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteItemResponse>} Promise resolving to the response
     */
    deleteItem(params: DeleteItemRequest, options?: RequestOptions): Promise<DeleteItemResponse>;
    /**
     * Delete item model.
     *
     * @param {DeleteModelRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteModelResponse>} Promise resolving to the response
     */
    deleteModel(params: DeleteModelRequest, options?: RequestOptions): Promise<DeleteModelResponse>;
    /**
     * This API generates a single consolidated image by combining the cover images of all selected items. It is typically used to create a unified product display image for kits or bundles.
     *
     * @param {GenerateKitImageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateKitImageResponse>} Promise resolving to the response
     */
    generateKitImage(params: GenerateKitImageRequest, options?: RequestOptions): Promise<GenerateKitImageResponse>;
    /**
     * Get the list of A Items under SIP Affiliate Shop corresponding to P Items under SIP Primary Shop.
     *
     * @param {GetAitemByPitemIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAitemByPitemIdResponse>} Promise resolving to the response
     */
    getAitemByPitemId(params: GetAitemByPitemIdRequest, options?: RequestOptions): Promise<GetAitemByPitemIdResponse>;
    /**
     * Use this Open API to get all vehicle list.
     *
     * @param {GetAllVehicleListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAllVehicleListResponse>} Promise resolving to the response
     */
    getAllVehicleList(params: GetAllVehicleListRequest, options?: RequestOptions): Promise<GetAllVehicleListResponse>;
    /**
     * Get the attribute tree for categories
     *
     * @param {GetAttributeTreeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAttributeTreeResponse>} Promise resolving to the response
     */
    getAttributeTree(params: GetAttributeTreeRequest, options?: RequestOptions): Promise<GetAttributeTreeResponse>;
    /**
     * Query batch task result
     *
     * @param {GetBatchTaskResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBatchTaskResultResponse>} Promise resolving to the response
     */
    getBatchTaskResult(params: GetBatchTaskResultRequest, options?: RequestOptions): Promise<GetBatchTaskResultResponse>;
    /**
     * Get boosted item list.
     *
     * @param {GetBoostedListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBoostedListResponse>} Promise resolving to the response
     */
    getBoostedList(params?: GetBoostedListRequest, options?: RequestOptions): Promise<GetBoostedListResponse>;
    /**
     * Get the brand data of a leaf category. More detail please check: https://open.shopee.com/developer-guide/209
     *
     * @param {GetBrandListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBrandListResponse>} Promise resolving to the response
     */
    getBrandList(params: GetBrandListRequest, options?: RequestOptions): Promise<GetBrandListResponse>;
    /**
     * Get category tree data. More detail please check https://open.shopee.com/developer-guide/209
     *
     * @param {GetCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCategoryResponse>} Promise resolving to the response
     */
    getCategory(params?: GetCategoryRequest, options?: RequestOptions): Promise<GetCategoryResponse>;
    /**
     * Use this api to get comment by shop_id, item_id, or comment_id, get up to 1000 comments.
     *
     * @param {GetCommentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCommentResponse>} Promise resolving to the response
     */
    getComment(params: GetCommentRequest, options?: RequestOptions): Promise<GetCommentResponse>;
    /**
     * get direct item by main item.
     *
     * @param {GetDirectItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetDirectItemListResponse>} Promise resolving to the response
     */
    getDirectItemList(params: GetDirectItemListRequest, options?: RequestOptions): Promise<GetDirectItemListResponse>;
    /**
     * get recommend price for direct shop.
     *
     * @param {GetDirectShopRecommendedPriceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetDirectShopRecommendedPriceResponse>} Promise resolving to the response
     */
    getDirectShopRecommendedPrice(params: GetDirectShopRecommendedPriceRequest, options?: RequestOptions): Promise<GetDirectShopRecommendedPriceResponse>;
    /**
     * Use this api to get basic info of item by item_id list.
     *
     * @param {GetItemBaseInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemBaseInfoResponse>} Promise resolving to the response
     */
    getItemBaseInfo(params: GetItemBaseInfoRequest, options?: RequestOptions): Promise<GetItemBaseInfoResponse>;
    /**
     * Get the content quality details (including content quality level, content issues, and system suggestions) for specific product list.
     *
     * @param {GetItemContentDiagnosisResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemContentDiagnosisResultResponse>} Promise resolving to the response
     */
    getItemContentDiagnosisResult(params: GetItemContentDiagnosisResultRequest, options?: RequestOptions): Promise<GetItemContentDiagnosisResultResponse>;
    /**
     * Use this api to get extra info of item by item_id list.
     *
     * @param {GetItemExtraInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemExtraInfoResponse>} Promise resolving to the response
     */
    getItemExtraInfo(params: GetItemExtraInfoRequest, options?: RequestOptions): Promise<GetItemExtraInfoResponse>;
    /**
     * Get item upload control.
     *
     * @param {GetItemLimitRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemLimitResponse>} Promise resolving to the response
     */
    getItemLimit(params?: GetItemLimitRequest, options?: RequestOptions): Promise<GetItemLimitResponse>;
    /**
     * Use this call to get a list of items.
     *
     * @param {GetItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemListResponse>} Promise resolving to the response
     */
    getItemList(params: GetItemListRequest, options?: RequestOptions): Promise<GetItemListResponse>;
    /**
     * Query the list of products and their content quality details by content quality level or content issues.
     *
     * @param {GetItemListByContentDiagnosisRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemListByContentDiagnosisResponse>} Promise resolving to the response
     */
    getItemListByContentDiagnosis(params: GetItemListByContentDiagnosisRequest, options?: RequestOptions): Promise<GetItemListByContentDiagnosisResponse>;
    /**
     * Get item promotion info.
     *
     * @param {GetItemPromotionRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemPromotionResponse>} Promise resolving to the response
     */
    getItemPromotion(params: GetItemPromotionRequest, options?: RequestOptions): Promise<GetItemPromotionResponse>;
    /**
     * Retrieves the current tenure configuration for an item.The item must belong to the authorized shop. Response fields:response.tenure_settingtoggle_status: Indicates whether SSPL tenure is enabled for the item.tenure_key: The active tenure key. It is 0 when SSPL tenure is not enabled.response.metadataallow_item_management: Indicates whether the seller is allowed to manage item-level tenure settings.sspl_possible_tenures: The tenure keys available for the shop.can_change_tenures：Whether seller can change exact tenure plan. - If allow_item_management is false, item-level tenure management is unavailable.- If allow_item_management is true, you can use the tenure function for the item.- If can_change_tenures is false, the tenure keys are fixed by the shop. You can only enable or disable tenure for the item.- If can_change_tenures is true, the tenure keys are not fixed by the shop. You can choose which tenure level to enable for the item.- For example, if the available tenure keys are [1, 3, 6], setting tenure_key to 1 enables 1-month tenure. Setting it to 3 enables both 1-month and 3-month tenures. Setting it to 6 enables 1-month, 3-month, and 6-month tenures.
     *
     * @param {GetItemTenureInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemTenureInfoResponse>} Promise resolving to the response
     */
    getItemTenureInfo(params?: GetItemTenureInfoRequest, options?: RequestOptions): Promise<GetItemTenureInfoResponse>;
    /**
     * get item violation info
     *
     * @param {GetItemViolationInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemViolationInfoResponse>} Promise resolving to the response
     */
    getItemViolationInfo(params: GetItemViolationInfoRequest, options?: RequestOptions): Promise<GetItemViolationInfoResponse>;
    /**
     * Get the kit basic information and kit components.
     *
     * @param {GetKitItemInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetKitItemInfoResponse>} Promise resolving to the response
     */
    getKitItemInfo(params: GetKitItemInfoRequest, options?: RequestOptions): Promise<GetKitItemInfoResponse>;
    /**
     * Get the limit of Kit item.
     *
     * @param {GetKitItemLimitRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetKitItemLimitResponse>} Promise resolving to the response
     */
    getKitItemLimit(params?: GetKitItemLimitRequest, options?: RequestOptions): Promise<GetKitItemLimitResponse>;
    /**
     * get main item by direct item.
     *
     * @param {GetMainItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMainItemListResponse>} Promise resolving to the response
     */
    getMainItemList(params: GetMainItemListRequest, options?: RequestOptions): Promise<GetMainItemListResponse>;
    /**
     * Get the mapping information between a Mart item and its corresponding outlet item by outlet item ID.
     *
     * @param {GetMartItemByOutletItemIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMartItemByOutletItemIdResponse>} Promise resolving to the response
     */
    getMartItemByOutletItemId(params: GetMartItemByOutletItemIdRequest, options?: RequestOptions): Promise<GetMartItemByOutletItemIdResponse>;
    /**
     * Get the mapping information between a Mart item and its corresponding outlet item by item ID.
     *
     * @param {GetMartItemMappingByIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetMartItemMappingByIdResponse>} Promise resolving to the response
     */
    getMartItemMappingById(params: GetMartItemMappingByIdRequest, options?: RequestOptions): Promise<GetMartItemMappingByIdResponse>;
    /**
     * Get model list of an item.
     *
     * @param {GetModelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetModelListResponse>} Promise resolving to the response
     */
    getModelList(params: GetModelListRequest, options?: RequestOptions): Promise<GetModelListResponse>;
    /**
     * Get product certification rule
     *
     * @param {GetProductCertificationRuleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProductCertificationRuleResponse>} Promise resolving to the response
     */
    getProductCertificationRule(params?: GetProductCertificationRuleRequest, options?: RequestOptions): Promise<GetProductCertificationRuleResponse>;
    /**
     * Get recommend attributes.
     *
     * @param {GetRecommendAttributeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecommendAttributeResponse>} Promise resolving to the response
     */
    getRecommendAttribute(params: GetRecommendAttributeRequest, options?: RequestOptions): Promise<GetRecommendAttributeResponse>;
    /**
     * Get new size chart detail. Now only local shop support to use this api to get new size chart detail.
     *
     * @param {GetSizeChartDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSizeChartDetailResponse>} Promise resolving to the response
     */
    getSizeChartDetail(params: GetSizeChartDetailRequest, options?: RequestOptions): Promise<GetSizeChartDetailResponse>;
    /**
     * Get new size chart list. Now only support local shop to use new size chart.
     *
     * @param {GetSizeChartListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSizeChartListResponse>} Promise resolving to the response
     */
    getSizeChartList(params: GetSizeChartListRequest, options?: RequestOptions): Promise<GetSizeChartListResponse>;
    /**
     * Get the details of an SSP or CSSP. At least one of ssp_id and cssp_id is required, and cssp_id takes priority when both are provided.The response covers the product content such as the category path, attributes, brand and variations. Each entry in cssps is a country-specific SSP under the SSP, and its tier_indices point to the selected options of the parent tier_variation.
     *
     * @param {GetSspDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSspDetailResponse>} Promise resolving to the response
     */
    getSspDetail(params?: GetSspDetailRequest, options?: RequestOptions): Promise<GetSspDetailResponse>;
    /**
     * Get the SSP enrollment recommendations of the authorized shop, separating items that can be enrolled automatically from items that may be enrolled after further action.auto_enroll_time is the automatic enrollment time in seconds as a future timestamp, returned for automatic enrollment only.
     *
     * @param {GetSspRecommendationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSspRecommendationResponse>} Promise resolving to the response
     */
    getSspRecommendation(params?: GetSspRecommendationRequest, options?: RequestOptions): Promise<GetSspRecommendationResponse>;
    /**
     * Get the standardized tier variation defined by Shopee, which is currently a three-layer tree structure.
     * The top layer is variations, the second layer is groups, groups are used to divide options, and the third layer is options.
     *
     * @param {GetVariationsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVariationsResponse>} Promise resolving to the response
     */
    getVariations(params: GetVariationsRequest, options?: RequestOptions): Promise<GetVariationsResponse>;
    /**
     * Use this Open API to get vehicle list by brand, model, year, and version.
     *
     * @param {GetVehicleListByCompatibilityDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVehicleListByCompatibilityDetailResponse>} Promise resolving to the response
     */
    getVehicleListByCompatibilityDetail(params: GetVehicleListByCompatibilityDetailRequest, options?: RequestOptions): Promise<GetVehicleListByCompatibilityDetailResponse>;
    /**
     * Get recommended weight. Now only BR shop support to use this api to get recommended weight.
     *
     * @param {GetWeightRecommendationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWeightRecommendationResponse>} Promise resolving to the response
     */
    getWeightRecommendation(params: GetWeightRecommendationRequest, options?: RequestOptions): Promise<GetWeightRecommendationResponse>;
    /**
     * This API allows you to update the tier structure of a product. Defining only color creates one tier, while color + size creates two tiers (maximum supported). Supported changes include: no tier ↔ one/two tiers, one tier ↔ two/no tier, and two tiers ↔ one/no tier. For details, see Developer Guide. Please wait at least 5 seconds after creating an item before creating variants, as processing may be delayed.
     *
     * @param {InitTierVariationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<InitTierVariationResponse>} Promise resolving to the response
     */
    initTierVariation(params: InitTierVariationRequest, options?: RequestOptions): Promise<InitTierVariationResponse>;
    /**
     * Link one or more models of an item to their country-specific SSPs. item_id and model_cssp_pairs are required, and each pair must contain model_id and cssp_id; ssp_id is optional.
     *
     * @param {LinkItemToSspRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<LinkItemToSspResponse>} Promise resolving to the response
     */
    linkItemToSsp(params: LinkItemToSspRequest, options?: RequestOptions): Promise<LinkItemToSspResponse>;
    /**
     * This API supports publishing an existing item from the mart shop to an outlet shop.
     *
     * @param {PublishItemToOutletShopRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<PublishItemToOutletShopResponse>} Promise resolving to the response
     */
    publishItemToOutletShop(params: PublishItemToOutletShopRequest, options?: RequestOptions): Promise<PublishItemToOutletShopResponse>;
    /**
     * Use this call to register a brand.
     *
     * @param {RegisterBrandRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<RegisterBrandResponse>} Promise resolving to the response
     */
    registerBrand(params: RegisterBrandRequest, options?: RequestOptions): Promise<RegisterBrandResponse>;
    /**
     * Use this api to reply comments from buyers in batch.
     *
     * @param {ReplyCommentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ReplyCommentResponse>} Promise resolving to the response
     */
    replyComment(params: ReplyCommentRequest, options?: RequestOptions): Promise<ReplyCommentResponse>;
    /**
     * this api is for searching attribute value list for attribute with support_search_value flag
     *
     * @param {SearchAttributeValueListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SearchAttributeValueListResponse>} Promise resolving to the response
     */
    searchAttributeValueList(params: SearchAttributeValueListRequest, options?: RequestOptions): Promise<SearchAttributeValueListResponse>;
    /**
     * Use this call to search item.
     *
     * @param {SearchItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SearchItemResponse>} Promise resolving to the response
     */
    searchItem(params: SearchItemRequest, options?: RequestOptions): Promise<SearchItemResponse>;
    /**
     * Search SSPs by title or by image. At most 50 results are returned.When image_id_list is provided, the search is based on image similarity and title is ignored; otherwise title must contain at least three characters.
     *
     * @param {SearchSspListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SearchSspListResponse>} Promise resolving to the response
     */
    searchSspList(params?: SearchSspListRequest, options?: RequestOptions): Promise<SearchSspListResponse>;
    /**
     * Use this API to retrieve Unpackaged SKU ID information for items that toggle on logistics channel 30029.
     *
     * @param {SearchUnpackagedModelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SearchUnpackagedModelListResponse>} Promise resolving to the response
     */
    searchUnpackagedModelList(params: SearchUnpackagedModelListRequest, options?: RequestOptions): Promise<SearchUnpackagedModelListResponse>;
    /**
     * Updates the SSPL tenure configuration for an item.Method: POSTRequest fieldsitem_id, tenure key.Required flag:true: Opts the item out of SSPL. tenure_key is ignored.false: Cancels the item’s opt-out status.tenure_keyCancels opt-out and updates the item tenure.0: means opt out  item tenure.Whether to update the tenure is inferred from whether tenure_key is provided. - If allow_item_management is false, item-level tenure management is unavailable.- If allow_item_management is true, you can use the tenure function for the item.- If can_change_tenures is false, the tenure keys are fixed by the shop. You can only enable or disable tenure for the item.- If can_change_tenures is true, the tenure keys are not fixed by the shop. You can choose which tenure level to enable for the item.- For example, if the available tenure keys are [1, 3, 6], setting tenure_key to 1 enables 1-month tenure. Setting it to 3 enables both 1-month and 3-month tenures. Setting it to 6 enables 1-month, 3-month, and 6-month tenures.
     *
     * @param {SetItemTenureInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetItemTenureInfoResponse>} Promise resolving to the response
     */
    setItemTenureInfo(params: SetItemTenureInfoRequest, options?: RequestOptions): Promise<SetItemTenureInfoResponse>;
    /**
     * Remove the SSP links of one or more models of an item. item_id and model_cssp_pairs are required, and each pair must contain model_id and cssp_id; ssp_id is optional.
     *
     * @param {UnlinkItemFromSspRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnlinkItemFromSspResponse>} Promise resolving to the response
     */
    unlinkItemFromSsp(params: UnlinkItemFromSspRequest, options?: RequestOptions): Promise<UnlinkItemFromSspResponse>;
    /**
     * Unlist item.
     *
     * @param {UnlistItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnlistItemResponse>} Promise resolving to the response
     */
    unlistItem(params: UnlistItemRequest, options?: RequestOptions): Promise<UnlistItemResponse>;
    /**
     * Update item.
     *
     * @param {UpdateItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateItemResponse>} Promise resolving to the response
     */
    updateItem(params: UpdateItemRequest, options?: RequestOptions): Promise<UpdateItemResponse>;
    /**
     * Update the kit basic information and kit components, only support adding kit variations and updating existing kit variation’s image, price, and model_sku, don’t support deleting existing kit variations and updating the items, main component and quantity per kit of existing kit variations.
     *
     * @param {UpdateKitItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateKitItemResponse>} Promise resolving to the response
     */
    updateKitItem(params: UpdateKitItemRequest, options?: RequestOptions): Promise<UpdateKitItemResponse>;
    /**
     * Update seller sku/ pre order/ model status for model. BCRS container settings can be updated using model[].bcrs_setting with model_id for each existing model.
     *
     * @param {UpdateModelRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateModelResponse>} Promise resolving to the response
     */
    updateModel(params: UpdateModelRequest, options?: RequestOptions): Promise<UpdateModelResponse>;
    /**
     * Update price.
     *
     * @param {UpdatePriceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdatePriceResponse>} Promise resolving to the response
     */
    updatePrice(params: UpdatePriceRequest, options?: RequestOptions): Promise<UpdatePriceResponse>;
    /**
     * Update sip item price.
     *
     * @param {UpdateSipItemPriceRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateSipItemPriceResponse>} Promise resolving to the response
     */
    updateSipItemPrice(params: UpdateSipItemPriceRequest, options?: RequestOptions): Promise<UpdateSipItemPriceResponse>;
    /**
     * Use this API to update one item_id for each call, but still can support updating multiple model_ids stock of the same item_id (If you need batch modification, please call multiple times)This API will update only "seller_stock".Whenever there is a promotion ongoing or upcoming, the total stock must be larger than or equal to real-time “reserved_stock” promotion stock (Please check v2.get_item_promotion API for more details). Items that are deleted will not be allowed to modify stock.
     *
     * @param {UpdateStockRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateStockResponse>} Promise resolving to the response
     */
    updateStock(params: UpdateStockRequest, options?: RequestOptions): Promise<UpdateStockResponse>;
    /**
     * This api can only be used without changing the tier structure, you can add options, delete options, and update the option image by this api. More detail please check: https://open.shopee.com/developer-guide/219
     *
     * @param {UpdateTierVariationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateTierVariationResponse>} Promise resolving to the response
     */
    updateTierVariation(params: UpdateTierVariationRequest, options?: RequestOptions): Promise<UpdateTierVariationResponse>;
}
