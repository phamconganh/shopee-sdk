import { GetAuthorisedResellerBrandRequest, GetAuthorisedResellerBrandResponse, GetBrShopOnboardingInfoRequest, GetBrShopOnboardingInfoResponse, GetProfileRequest, GetProfileResponse, GetShopHolidayModeRequest, GetShopHolidayModeResponse, GetShopInfoRequest, GetShopInfoResponse, GetShopNotificationRequest, GetShopNotificationResponse, GetWarehouseDetailRequest, GetWarehouseDetailResponse, SetShopHolidayModeRequest, SetShopHolidayModeResponse, UpdateProfileRequest, UpdateProfileResponse } from "../schemas/shop.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class ShopManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Get the authorised reseller brand list for the shop.
     *
     * @param {GetAuthorisedResellerBrandRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAuthorisedResellerBrandResponse>} Promise resolving to the response
     */
    getAuthorisedResellerBrand(params: GetAuthorisedResellerBrandRequest, options?: RequestOptions): Promise<GetAuthorisedResellerBrandResponse>;
    /**
     * [For BR Shop Only] Use this API to get shop KYC registration and qualification information.
     *
     * @param {GetBrShopOnboardingInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBrShopOnboardingInfoResponse>} Promise resolving to the response
     */
    getBrShopOnboardingInfo(params?: GetBrShopOnboardingInfoRequest, options?: RequestOptions): Promise<GetBrShopOnboardingInfoResponse>;
    /**
     * This API support to get information of shop.
     *
     * @param {GetProfileRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetProfileResponse>} Promise resolving to the response
     */
    getProfile(params?: GetProfileRequest, options?: RequestOptions): Promise<GetProfileResponse>;
    /**
     * Use this API to check whether a shop has enabled holiday mode and its ongoing and upcoming holiday mode period.
     *
     * @param {GetShopHolidayModeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopHolidayModeResponse>} Promise resolving to the response
     */
    getShopHolidayMode(params?: GetShopHolidayModeRequest, options?: RequestOptions): Promise<GetShopHolidayModeResponse>;
    /**
     * Use this call to get information of shop
     *
     * @param {GetShopInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopInfoResponse>} Promise resolving to the response
     */
    getShopInfo(params?: GetShopInfoRequest, options?: RequestOptions): Promise<GetShopInfoResponse>;
    /**
     * get Seller Center notification, the permission is controlled by App type
     *
     * @param {GetShopNotificationRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopNotificationResponse>} Promise resolving to the response
     */
    getShopNotification(params?: GetShopNotificationRequest, options?: RequestOptions): Promise<GetShopNotificationResponse>;
    /**
     * For given shop id and region, return warehouse info including warehouse id, address id and location id, return all warehouse with once call.
     *
     * @param {GetWarehouseDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWarehouseDetailResponse>} Promise resolving to the response
     */
    getWarehouseDetail(params?: GetWarehouseDetailRequest, options?: RequestOptions): Promise<GetWarehouseDetailResponse>;
    /**
     * Use this API to set holiday periods in advance for automatic on/off of holiday mode and there are two holiday modes allowing sellers to choose whether to accept new orders during holiday.
     *
     * @param {SetShopHolidayModeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetShopHolidayModeResponse>} Promise resolving to the response
     */
    setShopHolidayMode(params: SetShopHolidayModeRequest, options?: RequestOptions): Promise<SetShopHolidayModeResponse>;
    /**
     * This API support to let sellers to update the shop name, shop logo, and shop description.
     *
     * @param {UpdateProfileRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UpdateProfileResponse>} Promise resolving to the response
     */
    updateProfile(params?: UpdateProfileRequest, options?: RequestOptions): Promise<UpdateProfileResponse>;
}
