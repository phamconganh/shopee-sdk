import { AddShopFlashSaleItemsRequest, AddShopFlashSaleItemsResponse, CreateShopFlashSaleRequest, CreateShopFlashSaleResponse, DeleteShopFlashSaleRequest, DeleteShopFlashSaleResponse, DeleteShopFlashSaleItemsRequest, DeleteShopFlashSaleItemsResponse, GetItemCriteriaRequest, GetItemCriteriaResponse, GetShopFlashSaleRequest, GetShopFlashSaleResponse, GetShopFlashSaleItemsRequest, GetShopFlashSaleItemsResponse, GetShopFlashSaleListRequest, GetShopFlashSaleListResponse, GetTimeSlotIdRequest, GetTimeSlotIdResponse, UpdateShopFlashSaleRequest, UpdateShopFlashSaleResponse, UpdateShopFlashSaleItemsRequest, UpdateShopFlashSaleItemsResponse } from "../schemas/shop-flash-sale.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class ShopFlashSaleManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * add shop flash sale item
     *
     * @param {AddShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    addShopFlashSaleItems(params: AddShopFlashSaleItemsRequest, options?: RequestOptions): Promise<AddShopFlashSaleItemsResponse>;
    /**
     * creat shop flash sale
     *
     * @param {CreateShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateShopFlashSaleResponse>} Promise resolving to the response
     */
    createShopFlashSale(params: CreateShopFlashSaleRequest, options?: RequestOptions): Promise<CreateShopFlashSaleResponse>;
    /**
     * delete shop flash sale
     *
     * @param {DeleteShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShopFlashSaleResponse>} Promise resolving to the response
     */
    deleteShopFlashSale(params: DeleteShopFlashSaleRequest, options?: RequestOptions): Promise<DeleteShopFlashSaleResponse>;
    /**
     * delete shop flash sale items
     *
     * @param {DeleteShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    deleteShopFlashSaleItems(params: DeleteShopFlashSaleItemsRequest, options?: RequestOptions): Promise<DeleteShopFlashSaleItemsResponse>;
    /**
     * get shop flash sale item criteria
     *
     * @param {GetItemCriteriaRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemCriteriaResponse>} Promise resolving to the response
     */
    getItemCriteria(params?: GetItemCriteriaRequest, options?: RequestOptions): Promise<GetItemCriteriaResponse>;
    /**
     * get shop flash sale detail
     *
     * @param {GetShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopFlashSaleResponse>} Promise resolving to the response
     */
    getShopFlashSale(params: GetShopFlashSaleRequest, options?: RequestOptions): Promise<GetShopFlashSaleResponse>;
    /**
     * get shop flash sale items and item detail
     *
     * @param {GetShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    getShopFlashSaleItems(params: GetShopFlashSaleItemsRequest, options?: RequestOptions): Promise<GetShopFlashSaleItemsResponse>;
    /**
     * get shop flash sale list
     *
     * @param {GetShopFlashSaleListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopFlashSaleListResponse>} Promise resolving to the response
     */
    getShopFlashSaleList(params: GetShopFlashSaleListRequest, options?: RequestOptions): Promise<GetShopFlashSaleListResponse>;
    /**
     * get time slot id
     *
     * @param {GetTimeSlotIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTimeSlotIdResponse>} Promise resolving to the response
     */
    getTimeSlotId(params: GetTimeSlotIdRequest, options?: RequestOptions): Promise<GetTimeSlotIdResponse>;
    /**
     * edit shop flash sale(enable, disable)
     *
     * @param {UpdateShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShopFlashSaleResponse>} Promise resolving to the response
     */
    updateShopFlashSale(params: UpdateShopFlashSaleRequest, options?: RequestOptions): Promise<UpdateShopFlashSaleResponse>;
    /**
     * edit shop flash sale item, you can only edit the models in disbaled or enabled status
     *
     * @param {UpdateShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    updateShopFlashSaleItems(params: UpdateShopFlashSaleItemsRequest, options?: RequestOptions): Promise<UpdateShopFlashSaleItemsResponse>;
}
