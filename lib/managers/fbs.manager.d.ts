import { QueryBrShopBlockStatusRequest, QueryBrShopBlockStatusResponse, QueryBrShopEnrollmentStatusRequest, QueryBrShopEnrollmentStatusResponse, QueryBrShopInvoiceErrorRequest, QueryBrShopInvoiceErrorResponse, QueryBrSkuBlockStatusRequest, QueryBrSkuBlockStatusResponse } from "../schemas/fbs.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class FbsManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * This API checks whether an FBS shop is blocked due to invoice-related issues. When blocked, the shop cannot create new Inbound Requests, and its warehouse inventory is restricted from being sold.
     *
     * @param {QueryBrShopBlockStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrShopBlockStatusResponse>} Promise resolving to the response
     */
    queryBrShopBlockStatus(params?: QueryBrShopBlockStatusRequest, options?: RequestOptions): Promise<QueryBrShopBlockStatusResponse>;
    /**
     * This API checks whether a given shop_id is eligible to enroll in the Brazil Fulfilled-by-Shopee (FBS) service.
     *
     * @param {QueryBrShopEnrollmentStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrShopEnrollmentStatusResponse>} Promise resolving to the response
     */
    queryBrShopEnrollmentStatus(params?: QueryBrShopEnrollmentStatusRequest, options?: RequestOptions): Promise<QueryBrShopEnrollmentStatusResponse>;
    /**
     * This API handles failed invoice issuance for FBS-related processes, covering Inbound Requests, RTS Requests, Sales Orders, and Move Transfer Orders.
     *
     * @param {QueryBrShopInvoiceErrorRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrShopInvoiceErrorResponse>} Promise resolving to the response
     */
    queryBrShopInvoiceError(params?: QueryBrShopInvoiceErrorRequest, options?: RequestOptions): Promise<QueryBrShopInvoiceErrorResponse>;
    /**
     * This API checks whether an FBS product is blocked due to invoice-related issues. When blocked, the product cannot be included in new Inbound Requests, and its warehouse inventory is restricted from being sold.
     *
     * @param {QueryBrSkuBlockStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryBrSkuBlockStatusResponse>} Promise resolving to the response
     */
    queryBrSkuBlockStatus(params: QueryBrSkuBlockStatusRequest, options?: RequestOptions): Promise<QueryBrSkuBlockStatusResponse>;
}
