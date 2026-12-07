// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class ReturnsManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * v2.returns.accept_offer
     *
     * @param {AcceptOfferRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<AcceptOfferResponse>} Promise resolving to the response
     */
    async acceptOffer(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/accept_offer", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Sellers can only cancel compensation disputes, not normal disputes. This means that sellers can only cancel disputes when the return_status is ACCEPTED and the compensation_status is COMPENSATION_REQUESTED.
     *
     * @param {CancelDisputeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CancelDisputeResponse>} Promise resolving to the response
     */
    async cancelDispute(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/cancel_dispute", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Confirm refund
     *
     * @param {ConfirmRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ConfirmResponse>} Promise resolving to the response
     */
    async confirm(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/confirm", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Convert a specific format and pictures within 10M into url.
     *
     * @param {ConvertImageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<ConvertImageResponse>} Promise resolving to the response
     */
    async convertImage(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/convert_image", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Dispute return.
     *
     * Support to raise dispute when return_status in REQUESTED / PROCESSING/ACCEPTED
     *
     * @param {DisputeRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<DisputeResponse>} Promise resolving to the response
     */
    async dispute(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/dispute", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Get the available solutions offered to buyers.
     *
     * @param {GetAvailableSolutionsRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetAvailableSolutionsResponse>} Promise resolving to the response
     */
    async getAvailableSolutions(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/get_available_solutions", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get detail information of a return by return sn.
     *
     * @param {GetReturnDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetReturnDetailResponse>} Promise resolving to the response
     */
    async getReturnDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/get_return_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.create_time",
                "response.update_time",
                "response.due_date",
                "response.return_ship_due_date",
                "response.return_seller_due_date",
                "response.seller_proof.seller_evidence_deadline",
                "response.seller_compensation.seller_compensation_due_date",
                "response.negotiation.offer_due_date",
            ],
        });
    }
    /**
     * To get the dispute return reason.
     *
     * @param {GetReturnDisputeReasonRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetReturnDisputeReasonResponse>} Promise resolving to the response
     */
    async getReturnDisputeReason(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/get_return_dispute_reason", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this api to get detail information of many return by shop id.
     *
     * @param {GetReturnListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetReturnListResponse>} Promise resolving to the response
     */
    async getReturnList(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/get_return_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.return.create_time",
                "response.return.update_time",
                "response.return.due_date",
                "response.return.return_ship_due_date",
                "response.return.return_seller_due_date",
            ],
        });
    }
    /**
     * Get reverse and post-return logistics information of return request. For Normal RR, return complete reverse logistics information, for In-transit RR and Return-on-the-Spot, only return latest reverse logistics status, without providing complete reverse logistics information. For seller_validation, only one segment of reverse (buyer to seller), use tracking_info, for warehouse_validation, two segment of reverse (buyer to warehouse and warehouse to seller), use post_return_logistics_tracking_info.
     *
     * @param {GetReverseTrackingInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetReverseTrackingInfoResponse>} Promise resolving to the response
     */
    async getReverseTrackingInfo(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/get_reverse_tracking_info", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: [
                "response.reverse_logistics_update_time",
                "response.estimated_delivery_date_max",
                "response.estimated_delivery_date_min",
                "response.tracking_info.update_time",
                "response.post_return_logistics_update_time",
                "response.post_return_logistics_tracking_info.update_time",
            ],
        });
    }
    /**
     * Use this API to get the list of shipping carriers and request parameters needed before calling v2.returns.upload_shipping_proof. Only for TW and BR returns with is_seller_arrange = true.
     *
     * @param {GetShippingCarrierRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShippingCarrierResponse>} Promise resolving to the response
     */
    async getShippingCarrier(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/get_shipping_carrier", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * v2.returns.offer
     *
     * @param {OfferRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<OfferResponse>} Promise resolving to the response
     */
    async offer(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/offer", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Support sellers to query the evidence uploaded through the upload evidence API.
     *
     * @param {QueryProofRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<QueryProofResponse>} Promise resolving to the response
     */
    async queryProof(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/query_proof", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Support sellers to upload evidence, including text and pictures and videos converted into URLs.
     *
     * @param {UploadProofRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadProofResponse>} Promise resolving to the response
     */
    async uploadProof(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/upload_proof", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this API to upload shipping proof (Only for TW and BR returns with is_seller_arrange = true). This is not to upload evidence for disputes.
     *
     * @param {UploadShippingProofRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadShippingProofResponse>} Promise resolving to the response
     */
    async uploadShippingProof(params, options) {
        return ShopeeFetch.fetch(this.config, "/returns/upload_shipping_proof", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=returns.manager.js.map