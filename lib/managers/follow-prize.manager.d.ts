import { AddFollowPrizeRequest, AddFollowPrizeResponse, DeleteFollowPrizeRequest, DeleteFollowPrizeResponse, EndFollowPrizeRequest, EndFollowPrizeResponse, GetFollowPrizeDetailRequest, GetFollowPrizeDetailResponse, GetFollowPrizeListRequest, GetFollowPrizeListResponse, UpdateFollowPrizeRequest, UpdateFollowPrizeResponse } from "../schemas/follow-prize.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class FollowPrizeManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * OpenAPI add Follow Prize
     *
     * @param {AddFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddFollowPrizeResponse>} Promise resolving to the response
     */
    addFollowPrize(params: AddFollowPrizeRequest, options?: RequestOptions): Promise<AddFollowPrizeResponse>;
    /**
     * delete_follow_prize
     *
     * @param {DeleteFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteFollowPrizeResponse>} Promise resolving to the response
     */
    deleteFollowPrize(params: DeleteFollowPrizeRequest, options?: RequestOptions): Promise<DeleteFollowPrizeResponse>;
    /**
     * end follow prize
     *
     * @param {EndFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndFollowPrizeResponse>} Promise resolving to the response
     */
    endFollowPrize(params: EndFollowPrizeRequest, options?: RequestOptions): Promise<EndFollowPrizeResponse>;
    /**
     * get_follow_prize_detail
     *
     * @param {GetFollowPrizeDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetFollowPrizeDetailResponse>} Promise resolving to the response
     */
    getFollowPrizeDetail(params?: GetFollowPrizeDetailRequest, options?: RequestOptions): Promise<GetFollowPrizeDetailResponse>;
    /**
     * OpenAPI get_follow_prize_list
     *
     * @param {GetFollowPrizeListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetFollowPrizeListResponse>} Promise resolving to the response
     */
    getFollowPrizeList(params: GetFollowPrizeListRequest, options?: RequestOptions): Promise<GetFollowPrizeListResponse>;
    /**
     * update_follow_prize
     *
     * @param {UpdateFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateFollowPrizeResponse>} Promise resolving to the response
     */
    updateFollowPrize(params: UpdateFollowPrizeRequest, options?: RequestOptions): Promise<UpdateFollowPrizeResponse>;
}
