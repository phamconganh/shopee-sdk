// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class FirstMileManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Use this api to bind first mile tracking number for courier delivery method.
     *
     * @param {BindCourierDeliveryFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BindCourierDeliveryFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    async bindCourierDeliveryFirstMileTrackingNumber(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/bind_courier_delivery_first_mile_tracking_number", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to bind first mile tracking number.
     *
     * @param {BindFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<BindFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    async bindFirstMileTrackingNumber(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/bind_first_mile_tracking_number", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to cancel first mile tracking number for courier delivery method.
     *
     * @param {CancelCourierDeliveryFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CancelCourierDeliveryFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    async cancelCourierDeliveryFirstMileTrackingNumber(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/cancel_courier_delivery_first_mile_tracking_number", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to generate first mile tracking number for courier delivery method.
     *
     * @param {GenerateAndBindFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateAndBindFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    async generateAndBindFirstMileTrackingNumber(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/generate_and_bind_first_mile_tracking_number", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to generate first mile tracking number.
     *
     * @param {GenerateFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    async generateFirstMileTrackingNumber(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/generate_first_mile_tracking_number", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile channel list.
     *
     * @param {GetChannelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetChannelListResponse>} Promise resolving to the response
     */
    async getChannelList(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_channel_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get courier information for courier delivery method.
     *
     * @param {GetCourierDeliveryChannelListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryChannelListResponse>} Promise resolving to the response
     */
    async getCourierDeliveryChannelList(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_courier_delivery_channel_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile detail for courier delivery method.
     *
     * @param {GetCourierDeliveryDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryDetailResponse>} Promise resolving to the response
     */
    async getCourierDeliveryDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_courier_delivery_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get tracking number for courier delivery method.
     *
     * @param {GetCourierDeliveryTrackingNumberListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryTrackingNumberListResponse>} Promise resolving to the response
     */
    async getCourierDeliveryTrackingNumberList(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_courier_delivery_tracking_number_list", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile waybill file for courier delivery method.
     *
     * @param {GetCourierDeliveryWaybillRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetCourierDeliveryWaybillResponse>} Promise resolving to the response
     */
    async getCourierDeliveryWaybill(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_courier_delivery_waybill", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile detail.
     *
     * @param {GetDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetDetailResponse>} Promise resolving to the response
     */
    async getDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile tracking number list.
     *
     * @param {GetTrackingNumberListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTrackingNumberListResponse>} Promise resolving to the response
     */
    async getTrackingNumberList(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_tracking_number_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get transit warehouse list which is used for first mile tracking number generation for courier delivery method.
     *
     * @param {GetTransitWarehouseListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetTransitWarehouseListResponse>} Promise resolving to the response
     */
    async getTransitWarehouseList(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_transit_warehouse_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get unbind order list. It will only return orders unbound to first-mile that were created within the past 6 months.
     *
     * @param {GetUnbindOrderListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetUnbindOrderListResponse>} Promise resolving to the response
     */
    async getUnbindOrderList(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_unbind_order_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile waybill file.
     *
     * @param {GetWaybillRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWaybillResponse>} Promise resolving to the response
     */
    async getWaybill(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_waybill", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to get first mile waybill file link.
     *
     * @param {GetWaybillFilelinkRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWaybillFilelinkResponse>} Promise resolving to the response
     */
    async getWaybillFilelink(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/get_waybill_filelink", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to unbind first mile.
     *
     * @param {UnbindFirstMileTrackingNumberRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnbindFirstMileTrackingNumberResponse>} Promise resolving to the response
     */
    async unbindFirstMileTrackingNumber(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/unbind_first_mile_tracking_number", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this api to unbind orders from first mile tracking number or binding ID.
     *
     * @param {UnbindFirstMileTrackingNumberAllRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UnbindFirstMileTrackingNumberAllResponse>} Promise resolving to the response
     */
    async unbindFirstMileTrackingNumberAll(params, options) {
        return ShopeeFetch.fetch(this.config, "/first_mile/unbind_first_mile_tracking_number_all", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=first-mile.manager.js.map