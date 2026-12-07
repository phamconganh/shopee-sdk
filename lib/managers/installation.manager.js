// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class InstallationManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Receive installation order. Use this API to move installation status to PARCEL_PICKED_UP.
     *
     * @param {ReceiveInstallationOrderRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ReceiveInstallationOrderResponse>} Promise resolving to the response
     */
    async receiveInstallationOrder(params, options) {
        return ShopeeFetch.fetch(this.config, "/installation/receive_installation_order", {
            method: "POST",
            body: params,
            request: options,
        });
    }
    /**
     * Validate installation order OTP code. Use this API to validate OTP code when parcel status is PARCEL_PICKED_UP, PARCEL_REQUEST_CANCELLED, or PARCEL_CANCELLED.
     *
     * @param {ValidateInstallationOtpCodeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ValidateInstallationOtpCodeResponse>} Promise resolving to the response
     */
    async validateInstallationOtpCode(params, options) {
        return ShopeeFetch.fetch(this.config, "/installation/validate_installation_otp_code", {
            method: "POST",
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=installation.manager.js.map