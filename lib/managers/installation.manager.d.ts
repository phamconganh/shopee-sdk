import { ReceiveInstallationOrderRequest, ReceiveInstallationOrderResponse, ValidateInstallationOtpCodeRequest, ValidateInstallationOtpCodeResponse } from "../schemas/installation.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class InstallationManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Receive installation order. Use this API to move installation status to PARCEL_PICKED_UP.
     *
     * @param {ReceiveInstallationOrderRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ReceiveInstallationOrderResponse>} Promise resolving to the response
     */
    receiveInstallationOrder(params: ReceiveInstallationOrderRequest, options?: RequestOptions): Promise<ReceiveInstallationOrderResponse>;
    /**
     * Validate installation order OTP code. Use this API to validate OTP code when parcel status is PARCEL_PICKED_UP, PARCEL_REQUEST_CANCELLED, or PARCEL_CANCELLED.
     *
     * @param {ValidateInstallationOtpCodeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ValidateInstallationOtpCodeResponse>} Promise resolving to the response
     */
    validateInstallationOtpCode(params: ValidateInstallationOtpCodeRequest, options?: RequestOptions): Promise<ValidateInstallationOtpCodeResponse>;
}
