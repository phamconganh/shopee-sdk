import { ConfirmConsumedLostPushMessageRequest, ConfirmConsumedLostPushMessageResponse, GetAppPushConfigRequest, GetAppPushConfigResponse, GetLostPushMessageRequest, GetLostPushMessageResponse, SetAppPushConfigRequest, SetAppPushConfigResponse } from "../schemas/push.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class PushManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Confirm consumed lost push message
     *
     * @param {ConfirmConsumedLostPushMessageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ConfirmConsumedLostPushMessageResponse>} Promise resolving to the response
     */
    confirmConsumedLostPushMessage(params: ConfirmConsumedLostPushMessageRequest, options?: RequestOptions): Promise<ConfirmConsumedLostPushMessageResponse>;
    /**
     * you can get your app current push config setting through this api
     *
     * @param {GetAppPushConfigRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAppPushConfigResponse>} Promise resolving to the response
     */
    getAppPushConfig(params?: GetAppPushConfigRequest, options?: RequestOptions): Promise<GetAppPushConfigResponse>;
    /**
     * Get the lost push messages that were lost within 3 days of the current time and not confirmed to have been consumed
     *
     * @param {GetLostPushMessageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetLostPushMessageResponse>} Promise resolving to the response
     */
    getLostPushMessage(params?: GetLostPushMessageRequest, options?: RequestOptions): Promise<GetLostPushMessageResponse>;
    /**
     * you can turn on or turn off your app push config setting through this open api
     *
     * @param {SetAppPushConfigRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetAppPushConfigResponse>} Promise resolving to the response
     */
    setAppPushConfig(params?: SetAppPushConfigRequest, options?: RequestOptions): Promise<SetAppPushConfigResponse>;
}
