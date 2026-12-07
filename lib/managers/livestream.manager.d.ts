import { AddItemListRequest, AddItemListResponse, ApplyItemSetRequest, ApplyItemSetResponse, BanUserCommentRequest, BanUserCommentResponse, CreateSessionRequest, CreateSessionResponse, DeleteItemListRequest, DeleteItemListResponse, DeleteShowItemRequest, DeleteShowItemResponse, EndSessionRequest, EndSessionResponse, GetItemCountRequest, GetItemCountResponse, GetItemListRequest, GetItemListResponse, GetItemSetItemListRequest, GetItemSetItemListResponse, GetItemSetListRequest, GetItemSetListResponse, GetLatestCommentListRequest, GetLatestCommentListResponse, GetLikeItemListRequest, GetLikeItemListResponse, GetRecentItemListRequest, GetRecentItemListResponse, GetSessionDetailRequest, GetSessionDetailResponse, GetSessionItemMetricRequest, GetSessionItemMetricResponse, GetSessionMetricRequest, GetSessionMetricResponse, GetShowItemRequest, GetShowItemResponse, PostCommentRequest, PostCommentResponse, StartSessionRequest, StartSessionResponse, UnbanUserCommentRequest, UnbanUserCommentResponse, UpdateItemListRequest, UpdateItemListResponse, UpdateSessionRequest, UpdateSessionResponse, UpdateShowItemRequest, UpdateShowItemResponse, UploadImageRequest, UploadImageResponse } from "../schemas/livestream.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class LiveStreamManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Add items to item bag. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {AddItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddItemListResponse>} Promise resolving to the response
     */
    addItemList(params: AddItemListRequest, options?: RequestOptions): Promise<AddItemListResponse>;
    /**
     * Add product set to item bag. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {ApplyItemSetRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ApplyItemSetResponse>} Promise resolving to the response
     */
    applyItemSet(params: ApplyItemSetRequest, options?: RequestOptions): Promise<ApplyItemSetResponse>;
    /**
     * Ban the user from posting comments. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {BanUserCommentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BanUserCommentResponse>} Promise resolving to the response
     */
    banUserComment(params: BanUserCommentRequest, options?: RequestOptions): Promise<BanUserCommentResponse>;
    /**
     * Create a new live stream, include basic information, like cover, title, description, type (test live or normal live). (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {CreateSessionRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateSessionResponse>} Promise resolving to the response
     */
    createSession(params: CreateSessionRequest, options?: RequestOptions): Promise<CreateSessionResponse>;
    /**
     * Delete items from item bag. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {DeleteItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteItemListResponse>} Promise resolving to the response
     */
    deleteItemList(params: DeleteItemListRequest, options?: RequestOptions): Promise<DeleteItemListResponse>;
    /**
     * Unshow showing item. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {DeleteShowItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShowItemResponse>} Promise resolving to the response
     */
    deleteShowItem(params: DeleteShowItemRequest, options?: RequestOptions): Promise<DeleteShowItemResponse>;
    /**
     * End Live. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {EndSessionRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndSessionResponse>} Promise resolving to the response
     */
    endSession(params: EndSessionRequest, options?: RequestOptions): Promise<EndSessionResponse>;
    /**
     * Get the number of items in the shopping bag, including the current number of items in the shopping bag, the upper limit of the number, etc. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetItemCountRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemCountResponse>} Promise resolving to the response
     */
    getItemCount(params: GetItemCountRequest, options?: RequestOptions): Promise<GetItemCountResponse>;
    /**
     * Get the detail information of item in item bag, including item id, item serial number, etc.(For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemListResponse>} Promise resolving to the response
     */
    getItemList(params: GetItemListRequest, options?: RequestOptions): Promise<GetItemListResponse>;
    /**
     * Get the item list of the product set, including item name, id, etc. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetItemSetItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemSetItemListResponse>} Promise resolving to the response
     */
    getItemSetItemList(params: GetItemSetItemListRequest, options?: RequestOptions): Promise<GetItemSetItemListResponse>;
    /**
     * Get the product set of the live stream, including the product set name, id, and item number. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetItemSetListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemSetListResponse>} Promise resolving to the response
     */
    getItemSetList(params: GetItemSetListRequest, options?: RequestOptions): Promise<GetItemSetListResponse>;
    /**
     * Get live stream room comments in the last 10 seconds, including user id, user name, comment id, comment content, and comment time. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetLatestCommentListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetLatestCommentListResponse>} Promise resolving to the response
     */
    getLatestCommentList(params: GetLatestCommentListRequest, options?: RequestOptions): Promise<GetLatestCommentListResponse>;
    /**
     * Get the item list of My Likes tab.(For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetLikeItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetLikeItemListResponse>} Promise resolving to the response
     */
    getLikeItemList(params: GetLikeItemListRequest, options?: RequestOptions): Promise<GetLikeItemListResponse>;
    /**
     * Get the item list of the Recently tab. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetRecentItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetRecentItemListResponse>} Promise resolving to the response
     */
    getRecentItemList(params: GetRecentItemListRequest, options?: RequestOptions): Promise<GetRecentItemListResponse>;
    /**
     * Get basic information about the live streaming room, including cover, title, description, type (test live or normal live), create time, update time, stream url, etc. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetSessionDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSessionDetailResponse>} Promise resolving to the response
     */
    getSessionDetail(params: GetSessionDetailRequest, options?: RequestOptions): Promise<GetSessionDetailResponse>;
    /**
     * Get real-time indicator data of live stream products, including product clicks, add-to-cart, etc. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetSessionItemMetricRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSessionItemMetricResponse>} Promise resolving to the response
     */
    getSessionItemMetric(params: GetSessionItemMetricRequest, options?: RequestOptions): Promise<GetSessionItemMetricResponse>;
    /**
     * Get real-time indicator data of the live stream room, including the number of likes, comments, shares, views, etc.(For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetSessionMetricRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetSessionMetricResponse>} Promise resolving to the response
     */
    getSessionMetric(params: GetSessionMetricRequest, options?: RequestOptions): Promise<GetSessionMetricResponse>;
    /**
     * Get the showing item. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {GetShowItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShowItemResponse>} Promise resolving to the response
     */
    getShowItem(params: GetShowItemRequest, options?: RequestOptions): Promise<GetShowItemResponse>;
    /**
     * Post comment in the live stream as streamer. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {PostCommentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<PostCommentResponse>} Promise resolving to the response
     */
    postComment(params: PostCommentRequest, options?: RequestOptions): Promise<PostCommentResponse>;
    /**
     * Start Live. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {StartSessionRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<StartSessionResponse>} Promise resolving to the response
     */
    startSession(params: StartSessionRequest, options?: RequestOptions): Promise<StartSessionResponse>;
    /**
     * Unban a user from posting comments. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {UnbanUserCommentRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnbanUserCommentResponse>} Promise resolving to the response
     */
    unbanUserComment(params: UnbanUserCommentRequest, options?: RequestOptions): Promise<UnbanUserCommentResponse>;
    /**
     * Update the order of items in item bag. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {UpdateItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateItemListResponse>} Promise resolving to the response
     */
    updateItemList(params: UpdateItemListRequest, options?: RequestOptions): Promise<UpdateItemListResponse>;
    /**
     * Update live stream information, including cover, title, description, and type (test live or normal live). (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {UpdateSessionRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateSessionResponse>} Promise resolving to the response
     */
    updateSession(params: UpdateSessionRequest, options?: RequestOptions): Promise<UpdateSessionResponse>;
    /**
     * Set the showing item. (For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {UpdateShowItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShowItemResponse>} Promise resolving to the response
     */
    updateShowItem(params: UpdateShowItemRequest, options?: RequestOptions): Promise<UpdateShowItemResponse>;
    /**
     * Upload an image as the live stream cover.(For TW, ID, TH, PH, MY, SG, VN)
     *
     * @param {UploadImageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadImageResponse>} Promise resolving to the response
     */
    uploadImage(params: UploadImageRequest, options?: RequestOptions): Promise<UploadImageResponse>;
}
