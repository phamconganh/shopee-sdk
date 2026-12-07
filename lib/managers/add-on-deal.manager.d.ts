import { AddAddOnDealRequest, AddAddOnDealResponse, AddAddOnDealMainItemRequest, AddAddOnDealMainItemResponse, AddAddOnDealSubItemRequest, AddAddOnDealSubItemResponse, DeleteAddOnDealRequest, DeleteAddOnDealResponse, DeleteAddOnDealMainItemRequest, DeleteAddOnDealMainItemResponse, DeleteAddOnDealSubItemRequest, DeleteAddOnDealSubItemResponse, EndAddOnDealRequest, EndAddOnDealResponse, GetAddOnDealRequest, GetAddOnDealResponse, GetAddOnDealListRequest, GetAddOnDealListResponse, GetAddOnDealMainItemRequest, GetAddOnDealMainItemResponse, GetAddOnDealSubItemRequest, GetAddOnDealSubItemResponse, UpdateAddOnDealRequest, UpdateAddOnDealResponse, UpdateAddOnDealMainItemRequest, UpdateAddOnDealMainItemResponse, UpdateAddOnDealSubItemRequest, UpdateAddOnDealSubItemResponse } from "../schemas/add-on-deal.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class AddOnDealManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Add Add-on Deal
     *
     * @param {AddAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAddOnDealResponse>} Promise resolving to the response
     */
    addAddOnDeal(params: AddAddOnDealRequest, options?: RequestOptions): Promise<AddAddOnDealResponse>;
    /**
     * Add Add-on Deal Main Item
     *
     * @param {AddAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAddOnDealMainItemResponse>} Promise resolving to the response
     */
    addAddOnDealMainItem(params: AddAddOnDealMainItemRequest, options?: RequestOptions): Promise<AddAddOnDealMainItemResponse>;
    /**
     * Add Add-on Deal Sub Item
     *
     * @param {AddAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddAddOnDealSubItemResponse>} Promise resolving to the response
     */
    addAddOnDealSubItem(params: AddAddOnDealSubItemRequest, options?: RequestOptions): Promise<AddAddOnDealSubItemResponse>;
    /**
     * Delete Add-on Deal
     *
     * @param {DeleteAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteAddOnDealResponse>} Promise resolving to the response
     */
    deleteAddOnDeal(params: DeleteAddOnDealRequest, options?: RequestOptions): Promise<DeleteAddOnDealResponse>;
    /**
     * Delete Add-on Deal Main Item
     *
     * @param {DeleteAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteAddOnDealMainItemResponse>} Promise resolving to the response
     */
    deleteAddOnDealMainItem(params: DeleteAddOnDealMainItemRequest, options?: RequestOptions): Promise<DeleteAddOnDealMainItemResponse>;
    /**
     * Delete Add-on Deal Sub Item
     *
     * @param {DeleteAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteAddOnDealSubItemResponse>} Promise resolving to the response
     */
    deleteAddOnDealSubItem(params: DeleteAddOnDealSubItemRequest, options?: RequestOptions): Promise<DeleteAddOnDealSubItemResponse>;
    /**
     * End Add-on Deal
     *
     * @param {EndAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndAddOnDealResponse>} Promise resolving to the response
     */
    endAddOnDeal(params: EndAddOnDealRequest, options?: RequestOptions): Promise<EndAddOnDealResponse>;
    /**
     * Get Add-on Deal
     *
     * @param {GetAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealResponse>} Promise resolving to the response
     */
    getAddOnDeal(params: GetAddOnDealRequest, options?: RequestOptions): Promise<GetAddOnDealResponse>;
    /**
     * Get Add-on Deal List
     *
     * @param {GetAddOnDealListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealListResponse>} Promise resolving to the response
     */
    getAddOnDealList(params: GetAddOnDealListRequest, options?: RequestOptions): Promise<GetAddOnDealListResponse>;
    /**
     * Get Add-on Deal Main Item
     *
     * @param {GetAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealMainItemResponse>} Promise resolving to the response
     */
    getAddOnDealMainItem(params: GetAddOnDealMainItemRequest, options?: RequestOptions): Promise<GetAddOnDealMainItemResponse>;
    /**
     * Get Add-on Deal Sub Item
     *
     * @param {GetAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAddOnDealSubItemResponse>} Promise resolving to the response
     */
    getAddOnDealSubItem(params: GetAddOnDealSubItemRequest, options?: RequestOptions): Promise<GetAddOnDealSubItemResponse>;
    /**
     * Update Add-on Deal
     *
     * @param {UpdateAddOnDealRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAddOnDealResponse>} Promise resolving to the response
     */
    updateAddOnDeal(params: UpdateAddOnDealRequest, options?: RequestOptions): Promise<UpdateAddOnDealResponse>;
    /**
     * Update Add-on Deal Main Item
     *
     * @param {UpdateAddOnDealMainItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAddOnDealMainItemResponse>} Promise resolving to the response
     */
    updateAddOnDealMainItem(params: UpdateAddOnDealMainItemRequest, options?: RequestOptions): Promise<UpdateAddOnDealMainItemResponse>;
    /**
     * Update Add-on Deal Sub Item
     *
     * @param {UpdateAddOnDealSubItemRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateAddOnDealSubItemResponse>} Promise resolving to the response
     */
    updateAddOnDealSubItem(params: UpdateAddOnDealSubItemRequest, options?: RequestOptions): Promise<UpdateAddOnDealSubItemResponse>;
}
