// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class ShopManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Get the authorised reseller brand list for the shop.
     *
     * @param {GetAuthorisedResellerBrandRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAuthorisedResellerBrandResponse>} Promise resolving to the response
     */
    async getAuthorisedResellerBrand(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_authorised_reseller_brand", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * [For BR Shop Only] Use this API to get shop KYC registration and qualification information.
     *
     * @param {GetBrShopOnboardingInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBrShopOnboardingInfoResponse>} Promise resolving to the response
     */
    async getBrShopOnboardingInfo(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_br_shop_onboarding_info", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * This API support to get information of shop.
     *
     * @param {GetProfileRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProfileResponse>} Promise resolving to the response
     */
    async getProfile(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_profile", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this API to check whether a shop has enabled holiday mode and its ongoing and upcoming holiday mode period.
     *
     * @param {GetShopHolidayModeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopHolidayModeResponse>} Promise resolving to the response
     */
    async getShopHolidayMode(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_shop_holiday_mode", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.holiday_mode_mtime",
                "response.holiday_mode_start_time",
                "response.holiday_mode_end_time",
            ],
        });
    }
    /**
     * Use this call to get information of shop
     *
     * @param {GetShopInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopInfoResponse>} Promise resolving to the response
     */
    async getShopInfo(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_shop_info", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["auth_time", "expire_time"],
        });
    }
    /**
     * get Seller Center notification, the permission is controlled by App type
     *
     * @param {GetShopNotificationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopNotificationResponse>} Promise resolving to the response
     */
    async getShopNotification(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_shop_notification", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * For given shop id and region, return warehouse info including warehouse id, address id and location id, return all warehouse with once call.
     *
     * @param {GetWarehouseDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWarehouseDetailResponse>} Promise resolving to the response
     */
    async getWarehouseDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/get_warehouse_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this API to set holiday periods in advance for automatic on/off of holiday mode and there are two holiday modes allowing sellers to choose whether to accept new orders during holiday.
     *
     * @param {SetShopHolidayModeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetShopHolidayModeResponse>} Promise resolving to the response
     */
    async setShopHolidayMode(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/set_shop_holiday_mode", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * This API support to let sellers to update the shop name, shop logo, and shop description.
     *
     * @param {UpdateProfileRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateProfileResponse>} Promise resolving to the response
     */
    async updateProfile(params, options) {
        return ShopeeFetch.fetch(this.config, "/shop/update_profile", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=shop.manager.js.map