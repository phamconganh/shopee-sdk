import { GetBoundWhsInfoRequest, GetBoundWhsInfoResponse, GetCurrentInventoryRequest, GetCurrentInventoryResponse, GetExpiryReportRequest, GetExpiryReportResponse, GetFulfillmentMappingInventoryListRequest, GetFulfillmentMappingInventoryListResponse, GetStockAgingRequest, GetStockAgingResponse, GetStockMovementRequest, GetStockMovementResponse } from "../schemas/sbs.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class SbsManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * get bound warehouse by shop id
     *
     * @param {GetBoundWhsInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBoundWhsInfoResponse>} Promise resolving to the response
     */
    getBoundWhsInfo(params?: GetBoundWhsInfoRequest, options?: RequestOptions): Promise<GetBoundWhsInfoResponse>;
    /**
     * Get Seller Center Current Inventory Page Data
     *
     * @param {GetCurrentInventoryRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCurrentInventoryResponse>} Promise resolving to the response
     */
    getCurrentInventory(params: GetCurrentInventoryRequest, options?: RequestOptions): Promise<GetCurrentInventoryResponse>;
    /**
     * Seller Center Expiry Report page data
     *
     * @param {GetExpiryReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetExpiryReportResponse>} Promise resolving to the response
     */
    getExpiryReport(params: GetExpiryReportRequest, options?: RequestOptions): Promise<GetExpiryReportResponse>;
    /**
     * This API is designed for sellers using Fulfillment Mapping and their ERP systems.It allows callers to query the corresponding mapping and inventory information using the MTSKU ID of either a Bundle SKU or a Parent SKU, supporting automated inventory reconciliation and planning, improving Parent SKU inventory visibility, and reducing manual operations and cross-channel overselling risks.
     *
     * @param {GetFulfillmentMappingInventoryListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetFulfillmentMappingInventoryListResponse>} Promise resolving to the response
     */
    getFulfillmentMappingInventoryList(params?: GetFulfillmentMappingInventoryListRequest, options?: RequestOptions): Promise<GetFulfillmentMappingInventoryListResponse>;
    /**
     * Get Seller Center Stock Aging page data
     *
     * @param {GetStockAgingRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetStockAgingResponse>} Promise resolving to the response
     */
    getStockAging(params: GetStockAgingRequest, options?: RequestOptions): Promise<GetStockAgingResponse>;
    /**
     * Get Seller Center，Stock Movement page data
     *
     * @param {GetStockMovementRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetStockMovementResponse>} Promise resolving to the response
     */
    getStockMovement(params: GetStockMovementRequest, options?: RequestOptions): Promise<GetStockMovementResponse>;
}
