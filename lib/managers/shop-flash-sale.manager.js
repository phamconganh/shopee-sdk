// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class ShopFlashSaleManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * add shop flash sale item
     *
     * @param {AddShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    async addShopFlashSaleItems(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/add_shop_flash_sale_items", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * creat shop flash sale
     *
     * @param {CreateShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CreateShopFlashSaleResponse>} Promise resolving to the response
     */
    async createShopFlashSale(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/create_shop_flash_sale", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * delete shop flash sale
     *
     * @param {DeleteShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShopFlashSaleResponse>} Promise resolving to the response
     */
    async deleteShopFlashSale(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/delete_shop_flash_sale", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * delete shop flash sale items
     *
     * @param {DeleteShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    async deleteShopFlashSaleItems(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/delete_shop_flash_sale_items", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * get shop flash sale item criteria
     *
     * @param {GetItemCriteriaRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemCriteriaResponse>} Promise resolving to the response
     */
    async getItemCriteria(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/get_item_criteria", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * get shop flash sale detail
     *
     * @param {GetShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopFlashSaleResponse>} Promise resolving to the response
     */
    async getShopFlashSale(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/get_shop_flash_sale", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.start_time", "response.end_time"],
        });
    }
    /**
     * get shop flash sale items and item detail
     *
     * @param {GetShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    async getShopFlashSaleItems(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/get_shop_flash_sale_items", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * get shop flash sale list
     *
     * @param {GetShopFlashSaleListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopFlashSaleListResponse>} Promise resolving to the response
     */
    async getShopFlashSaleList(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/get_shop_flash_sale_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["flash_sale_list.start_time", "flash_sale_list.end_time"],
        });
    }
    /**
     * get time slot id
     *
     * @param {GetTimeSlotIdRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTimeSlotIdResponse>} Promise resolving to the response
     */
    async getTimeSlotId(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/get_time_slot_id", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.start_time", "response.end_time"],
        });
    }
    /**
     * edit shop flash sale(enable, disable)
     *
     * @param {UpdateShopFlashSaleRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShopFlashSaleResponse>} Promise resolving to the response
     */
    async updateShopFlashSale(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/update_shop_flash_sale", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * edit shop flash sale item, you can only edit the models in disbaled or enabled status
     *
     * @param {UpdateShopFlashSaleItemsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateShopFlashSaleItemsResponse>} Promise resolving to the response
     */
    async updateShopFlashSaleItems(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop_flash_sale/update_shop_flash_sale_items", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=shop-flash-sale.manager.js.map