import { BindCourierDeliveryFirstMileTrackingNumberRequest, BindCourierDeliveryFirstMileTrackingNumberResponse, BindFirstMileTrackingNumberRequest, BindFirstMileTrackingNumberResponse, CancelCourierDeliveryFirstMileTrackingNumberRequest, CancelCourierDeliveryFirstMileTrackingNumberResponse, GenerateAndBindFirstMileTrackingNumberRequest, GenerateAndBindFirstMileTrackingNumberResponse, GenerateFirstMileTrackingNumberRequest, GenerateFirstMileTrackingNumberResponse, GetChannelListRequest, GetChannelListResponse, GetCourierDeliveryChannelListRequest, GetCourierDeliveryChannelListResponse, GetCourierDeliveryDetailRequest, GetCourierDeliveryDetailResponse, GetCourierDeliveryTrackingNumberListRequest, GetCourierDeliveryTrackingNumberListResponse, GetCourierDeliveryWaybillRequest, GetCourierDeliveryWaybillResponse, GetDetailRequest, GetDetailResponse, GetTrackingNumberListRequest, GetTrackingNumberListResponse, GetTransitWarehouseListRequest, GetTransitWarehouseListResponse, GetUnbindOrderListRequest, GetUnbindOrderListResponse, GetWaybillRequest, GetWaybillResponse, GetWaybillFilelinkRequest, GetWaybillFilelinkResponse, UnbindFirstMileTrackingNumberRequest, UnbindFirstMileTrackingNumberResponse, UnbindFirstMileTrackingNumberAllRequest, UnbindFirstMileTrackingNumberAllResponse } from "../schemas/first-mile.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class FirstMileManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Use this api to bind first mile tracking number for courier delivery method.
     *
     * @param {BindCourierDeliveryFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BindCourierDeliveryFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    bindCourierDeliveryFirstMileTrackingNumber(params: BindCourierDeliveryFirstMileTrackingNumberRequest, options?: RequestOptions): Promise<BindCourierDeliveryFirstMileTrackingNumberResponse>;
    /**
     * Use this api to bind first mile tracking number.
     *
     * @param {BindFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BindFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    bindFirstMileTrackingNumber(params: BindFirstMileTrackingNumberRequest, options?: RequestOptions): Promise<BindFirstMileTrackingNumberResponse>;
    /**
     * Use this api to cancel first mile tracking number for courier delivery method.
     *
     * @param {CancelCourierDeliveryFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CancelCourierDeliveryFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    cancelCourierDeliveryFirstMileTrackingNumber(params: CancelCourierDeliveryFirstMileTrackingNumberRequest, options?: RequestOptions): Promise<CancelCourierDeliveryFirstMileTrackingNumberResponse>;
    /**
     * Use this api to generate first mile tracking number for courier delivery method.
     *
     * @param {GenerateAndBindFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateAndBindFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    generateAndBindFirstMileTrackingNumber(params: GenerateAndBindFirstMileTrackingNumberRequest, options?: RequestOptions): Promise<GenerateAndBindFirstMileTrackingNumberResponse>;
    /**
     * Use this api to generate first mile tracking number.
     *
     * @param {GenerateFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    generateFirstMileTrackingNumber(params: GenerateFirstMileTrackingNumberRequest, options?: RequestOptions): Promise<GenerateFirstMileTrackingNumberResponse>;
    /**
     * Use this api to get first mile channel list.
     *
     * @param {GetChannelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetChannelListResponse>} Promise resolving to the response
     */
    getChannelList(params?: GetChannelListRequest, options?: RequestOptions): Promise<GetChannelListResponse>;
    /**
     * Use this api to get courier information for courier delivery method.
     *
     * @param {GetCourierDeliveryChannelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryChannelListResponse>} Promise resolving to the response
     */
    getCourierDeliveryChannelList(params?: GetCourierDeliveryChannelListRequest, options?: RequestOptions): Promise<GetCourierDeliveryChannelListResponse>;
    /**
     * Use this api to get first mile detail for courier delivery method.
     *
     * @param {GetCourierDeliveryDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryDetailResponse>} Promise resolving to the response
     */
    getCourierDeliveryDetail(params: GetCourierDeliveryDetailRequest, options?: RequestOptions): Promise<GetCourierDeliveryDetailResponse>;
    /**
     * Use this api to get tracking number for courier delivery method.
     *
     * @param {GetCourierDeliveryTrackingNumberListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryTrackingNumberListResponse>} Promise resolving to the response
     */
    getCourierDeliveryTrackingNumberList(params?: GetCourierDeliveryTrackingNumberListRequest, options?: RequestOptions): Promise<GetCourierDeliveryTrackingNumberListResponse>;
    /**
     * Use this api to get first mile waybill file for courier delivery method.
     *
     * @param {GetCourierDeliveryWaybillRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryWaybillResponse>} Promise resolving to the response
     */
    getCourierDeliveryWaybill(params: GetCourierDeliveryWaybillRequest, options?: RequestOptions): Promise<GetCourierDeliveryWaybillResponse>;
    /**
     * Use this api to get first mile detail.
     *
     * @param {GetDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetDetailResponse>} Promise resolving to the response
     */
    getDetail(params: GetDetailRequest, options?: RequestOptions): Promise<GetDetailResponse>;
    /**
     * Use this api to get first mile tracking number list.
     *
     * @param {GetTrackingNumberListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTrackingNumberListResponse>} Promise resolving to the response
     */
    getTrackingNumberList(params: GetTrackingNumberListRequest, options?: RequestOptions): Promise<GetTrackingNumberListResponse>;
    /**
     * Use this api to get transit warehouse list which is used for first mile tracking number generation for courier delivery method.
     *
     * @param {GetTransitWarehouseListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTransitWarehouseListResponse>} Promise resolving to the response
     */
    getTransitWarehouseList(params?: GetTransitWarehouseListRequest, options?: RequestOptions): Promise<GetTransitWarehouseListResponse>;
    /**
     * Use this api to get unbind order list. It will only return orders unbound to first-mile that were created within the past 6 months.
     *
     * @param {GetUnbindOrderListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetUnbindOrderListResponse>} Promise resolving to the response
     */
    getUnbindOrderList(params?: GetUnbindOrderListRequest, options?: RequestOptions): Promise<GetUnbindOrderListResponse>;
    /**
     * Use this api to get first mile waybill file.
     *
     * @param {GetWaybillRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWaybillResponse>} Promise resolving to the response
     */
    getWaybill(params: GetWaybillRequest, options?: RequestOptions): Promise<GetWaybillResponse>;
    /**
     * Use this api to get first mile waybill file link.
     *
     * @param {GetWaybillFilelinkRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWaybillFilelinkResponse>} Promise resolving to the response
     */
    getWaybillFilelink(params: GetWaybillFilelinkRequest, options?: RequestOptions): Promise<GetWaybillFilelinkResponse>;
    /**
     * Use this api to unbind first mile.
     *
     * @param {UnbindFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnbindFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    unbindFirstMileTrackingNumber(params: UnbindFirstMileTrackingNumberRequest, options?: RequestOptions): Promise<UnbindFirstMileTrackingNumberResponse>;
    /**
     * Use this api to unbind orders from first mile tracking number or binding ID.
     *
     * @param {UnbindFirstMileTrackingNumberAllRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnbindFirstMileTrackingNumberAllResponse>} Promise resolving to the response
     */
    unbindFirstMileTrackingNumberAll(params: UnbindFirstMileTrackingNumberAllRequest, options?: RequestOptions): Promise<UnbindFirstMileTrackingNumberAllResponse>;
}
