// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class TopPicksManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * add one collection
     *
     * @param {AddTopPicksRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddTopPicksResponse>} Promise resolving to the response
     */
    async addTopPicks(params, options) {
        return ShopeeFetch.fetch(this.config, "/top_picks/add_top_picks", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * delete a collection
     *
     * @param {DeleteTopPicksRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteTopPicksResponse>} Promise resolving to the response
     */
    async deleteTopPicks(params, options) {
        return ShopeeFetch.fetch(this.config, "/top_picks/delete_top_picks", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * get one TopPicks
     *
     * @param {GetTopPicksListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTopPicksListResponse>} Promise resolving to the response
     */
    async getTopPicksList(params, options) {
        return ShopeeFetch.fetch(this.config, "/top_picks/get_top_picks_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * update a collection info
     *
     * @param {UpdateTopPicksRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateTopPicksResponse>} Promise resolving to the response
     */
    async updateTopPicks(params, options) {
        return ShopeeFetch.fetch(this.config, "/top_picks/update_top_picks", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=top-picks.manager.js.map