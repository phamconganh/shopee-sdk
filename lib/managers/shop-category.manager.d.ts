import { AddItemListRequest, AddItemListResponse, AddShopCategoryRequest, AddShopCategoryResponse, DeleteItemListRequest, DeleteItemListResponse, DeleteShopCategoryRequest, DeleteShopCategoryResponse, GetItemListRequest, GetItemListResponse, GetShopCategoryListRequest, GetShopCategoryListResponse, UpdateShopCategoryRequest, UpdateShopCategoryResponse } from "../schemas/shop-category.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class ShopCategoryManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Use this call to add items list to certain shop_category
     *
     * @param {AddItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddItemListResponse>} Promise resolving to the response
     */
    addItemList(params: AddItemListRequest, options?: RequestOptions): Promise<AddItemListResponse>;
    /**
     * Use this call to add a new shop collecion
     *
     * @param {AddShopCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddShopCategoryResponse>} Promise resolving to the response
     */
    addShopCategory(params: AddShopCategoryRequest, options?: RequestOptions): Promise<AddShopCategoryResponse>;
    /**
     * Use this api to delete items from shop category
     *
     * @param {DeleteItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteItemListResponse>} Promise resolving to the response
     */
    deleteItemList(params: DeleteItemListRequest, options?: RequestOptions): Promise<DeleteItemListResponse>;
    /**
     * Use this call to delete a existing shop collecion
     *
     * @param {DeleteShopCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShopCategoryResponse>} Promise resolving to the response
     */
    deleteShopCategory(params: DeleteShopCategoryRequest, options?: RequestOptions): Promise<DeleteShopCategoryResponse>;
    /**
     * Use this call to get items list of certain shop_category
     *
     * @param {GetItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemListResponse>} Promise resolving to the response
     */
    getItemList(params: GetItemListRequest, options?: RequestOptions): Promise<GetItemListResponse>;
    /**
     * Use this call to get list of shop categories
     *
     * @param {GetShopCategoryListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopCategoryListResponse>} Promise resolving to the response
     */
    getShopCategoryList(params: GetShopCategoryListRequest, options?: RequestOptions): Promise<GetShopCategoryListResponse>;
    /**
     * Use this call to update a existing collecion
     *
     * @param {UpdateShopCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShopCategoryResponse>} Promise resolving to the response
     */
    updateShopCategory(params: UpdateShopCategoryRequest, options?: RequestOptions): Promise<UpdateShopCategoryResponse>;
}
