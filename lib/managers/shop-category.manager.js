// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class ShopCategoryManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Use this call to add items list to certain shop_category
     *
     * @param {AddItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddItemListResponse>} Promise resolving to the response
     */
    async addItemList(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/add_item_list", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this call to add a new shop collecion
     *
     * @param {AddShopCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddShopCategoryResponse>} Promise resolving to the response
     */
    async addShopCategory(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/add_shop_category", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to delete items from shop category
     *
     * @param {DeleteItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteItemListResponse>} Promise resolving to the response
     */
    async deleteItemList(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/delete_item_list", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this call to delete a existing shop collecion
     *
     * @param {DeleteShopCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShopCategoryResponse>} Promise resolving to the response
     */
    async deleteShopCategory(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/delete_shop_category", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this call to get items list of certain shop_category
     *
     * @param {GetItemListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemListResponse>} Promise resolving to the response
     */
    async getItemList(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/get_item_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this call to get list of shop categories
     *
     * @param {GetShopCategoryListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopCategoryListResponse>} Promise resolving to the response
     */
    async getShopCategoryList(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/get_shop_category_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this call to update a existing collecion
     *
     * @param {UpdateShopCategoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShopCategoryResponse>} Promise resolving to the response
     */
    async updateShopCategory(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_category/update_shop_category", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=shop-category.manager.js.map