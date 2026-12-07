// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class FollowPrizeManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * OpenAPI add Follow Prize
     *
     * @param {AddFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddFollowPrizeResponse>} Promise resolving to the response
     */
    async addFollowPrize(params, options) {
        return ShopeeFetch.fetch(this.config, "/follow_prize/add_follow_prize", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * delete_follow_prize
     *
     * @param {DeleteFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteFollowPrizeResponse>} Promise resolving to the response
     */
    async deleteFollowPrize(params, options) {
        return ShopeeFetch.fetch(this.config, "/follow_prize/delete_follow_prize", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * end follow prize
     *
     * @param {EndFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndFollowPrizeResponse>} Promise resolving to the response
     */
    async endFollowPrize(params, options) {
        return ShopeeFetch.fetch(this.config, "/follow_prize/end_follow_prize", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * get_follow_prize_detail
     *
     * @param {GetFollowPrizeDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetFollowPrizeDetailResponse>} Promise resolving to the response
     */
    async getFollowPrizeDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/follow_prize/get_follow_prize_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.start_time", "response.end_time"],
        });
    }
    /**
     * OpenAPI get_follow_prize_list
     *
     * @param {GetFollowPrizeListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetFollowPrizeListResponse>} Promise resolving to the response
     */
    async getFollowPrizeList(params, options) {
        return ShopeeFetch.fetch(this.config, "/follow_prize/get_follow_prize_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.follow_prize_list.start_time",
                "response.follow_prize_list.end_time",
            ],
        });
    }
    /**
     * update_follow_prize
     *
     * @param {UpdateFollowPrizeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateFollowPrizeResponse>} Promise resolving to the response
     */
    async updateFollowPrize(params, options) {
        return ShopeeFetch.fetch(this.config, "/follow_prize/update_follow_prize", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=follow-prize.manager.js.map