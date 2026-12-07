import { AddTopPicksRequest, AddTopPicksResponse, DeleteTopPicksRequest, DeleteTopPicksResponse, GetTopPicksListRequest, GetTopPicksListResponse, UpdateTopPicksRequest, UpdateTopPicksResponse } from "../schemas/top-picks.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class TopPicksManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * add one collection
     *
     * @param {AddTopPicksRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddTopPicksResponse>} Promise resolving to the response
     */
    addTopPicks(params: AddTopPicksRequest, options?: RequestOptions): Promise<AddTopPicksResponse>;
    /**
     * delete a collection
     *
     * @param {DeleteTopPicksRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteTopPicksResponse>} Promise resolving to the response
     */
    deleteTopPicks(params: DeleteTopPicksRequest, options?: RequestOptions): Promise<DeleteTopPicksResponse>;
    /**
     * get one TopPicks
     *
     * @param {GetTopPicksListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTopPicksListResponse>} Promise resolving to the response
     */
    getTopPicksList(params?: GetTopPicksListRequest, options?: RequestOptions): Promise<GetTopPicksListResponse>;
    /**
     * update a collection info
     *
     * @param {UpdateTopPicksRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateTopPicksResponse>} Promise resolving to the response
     */
    updateTopPicks(params: UpdateTopPicksRequest, options?: RequestOptions): Promise<UpdateTopPicksResponse>;
}
