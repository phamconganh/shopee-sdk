// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class VoucherManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Add voucher
     *
     * @param {AddVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AddVoucherResponse>} Promise resolving to the response
     */
    async addVoucher(params, options) {
        return ShopeeFetch.fetch(this.config, "/voucher/add_voucher", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Delete voucher
     *
     * @param {DeleteVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DeleteVoucherResponse>} Promise resolving to the response
     */
    async deleteVoucher(params, options) {
        return ShopeeFetch.fetch(this.config, "/voucher/delete_voucher", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * End Voucher
     *
     * @param {EndVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<EndVoucherResponse>} Promise resolving to the response
     */
    async endVoucher(params, options) {
        return ShopeeFetch.fetch(this.config, "/voucher/end_voucher", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Get Voucher Detail
     *
     * @param {GetVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVoucherResponse>} Promise resolving to the response
     */
    async getVoucher(params, options) {
        return ShopeeFetch.fetch(this.config, "/voucher/get_voucher", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.start_time", "response.end_time", "response.display_start_time"],
        });
    }
    /**
     * Get Voucher List
     *
     * @param {GetVoucherListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVoucherListResponse>} Promise resolving to the response
     */
    async getVoucherList(params, options) {
        return ShopeeFetch.fetch(this.config, "/voucher/get_voucher_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.voucher_list.start_time",
                "response.voucher_list.end_time",
                "response.voucher_list.display_start_time",
            ],
        });
    }
    /**
     * Update voucher
     *
     * @param {UpdateVoucherRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateVoucherResponse>} Promise resolving to the response
     */
    async updateVoucher(params, options) {
        return ShopeeFetch.fetch(this.config, "/voucher/update_voucher", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=voucher.manager.js.map