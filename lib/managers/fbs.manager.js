// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class FbsManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * This API checks whether an FBS shop is blocked due to invoice-related issues. When blocked, the shop cannot create new Inbound Requests, and its warehouse inventory is restricted from being sold.
     *
     * @param {QueryBrShopBlockStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrShopBlockStatusResponse>} Promise resolving to the response
     */
    async queryBrShopBlockStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/fbs/query_br_shop_block_status", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * This API checks whether a given shop_id is eligible to enroll in the Brazil Fulfilled-by-Shopee (FBS) service.
     *
     * @param {QueryBrShopEnrollmentStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrShopEnrollmentStatusResponse>} Promise resolving to the response
     */
    async queryBrShopEnrollmentStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/fbs/query_br_shop_enrollment_status", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * This API handles failed invoice issuance for FBS-related processes, covering Inbound Requests, RTS Requests, Sales Orders, and Move Transfer Orders.
     *
     * @param {QueryBrShopInvoiceErrorRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrShopInvoiceErrorResponse>} Promise resolving to the response
     */
    async queryBrShopInvoiceError(params, options) {
        return ShopeeFetch.fetch(this.config, "/fbs/query_br_shop_invoice_error", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * This API checks whether an FBS product is blocked due to invoice-related issues. When blocked, the product cannot be included in new Inbound Requests, and its warehouse inventory is restricted from being sold.
     *
     * @param {QueryBrSkuBlockStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrSkuBlockStatusResponse>} Promise resolving to the response
     */
    async queryBrSkuBlockStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/fbs/query_br_sku_block_status", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
}
//# sourceMappingURL=fbs.manager.js.map