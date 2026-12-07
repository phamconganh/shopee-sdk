import { AddVoucherRequest, AddVoucherResponse, DeleteVoucherRequest, DeleteVoucherResponse, EndVoucherRequest, EndVoucherResponse, GetVoucherRequest, GetVoucherResponse, GetVoucherListRequest, GetVoucherListResponse, UpdateVoucherRequest, UpdateVoucherResponse } from "../schemas/voucher.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class VoucherManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Add voucher
     *
     * @param {AddVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddVoucherResponse>} Promise resolving to the response
     */
    addVoucher(params: AddVoucherRequest, options?: RequestOptions): Promise<AddVoucherResponse>;
    /**
     * Delete voucher
     *
     * @param {DeleteVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteVoucherResponse>} Promise resolving to the response
     */
    deleteVoucher(params: DeleteVoucherRequest, options?: RequestOptions): Promise<DeleteVoucherResponse>;
    /**
     * End Voucher
     *
     * @param {EndVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndVoucherResponse>} Promise resolving to the response
     */
    endVoucher(params: EndVoucherRequest, options?: RequestOptions): Promise<EndVoucherResponse>;
    /**
     * Get Voucher Detail
     *
     * @param {GetVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVoucherResponse>} Promise resolving to the response
     */
    getVoucher(params: GetVoucherRequest, options?: RequestOptions): Promise<GetVoucherResponse>;
    /**
     * Get Voucher List
     *
     * @param {GetVoucherListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVoucherListResponse>} Promise resolving to the response
     */
    getVoucherList(params: GetVoucherListRequest, options?: RequestOptions): Promise<GetVoucherListResponse>;
    /**
     * Update voucher
     *
     * @param {UpdateVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateVoucherResponse>} Promise resolving to the response
     */
    updateVoucher(params: UpdateVoucherRequest, options?: RequestOptions): Promise<UpdateVoucherResponse>;
}
