// NOTE: This file is auto-generated. Do not edit directly.
import { BaseManager } from "./base.manager.js";
import { ShopeeFetch } from "../fetch.js";
export class PaymentManager extends BaseManager {
    constructor(config) {
        super(config);
    }
    /**
     * Trigger income report generation.
     *
     * @param {GenerateIncomeReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateIncomeReportResponse>} Promise resolving to the response
     */
    async generateIncomeReport(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/generate_income_report", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Trigger income statement generation.
     *
     * @param {GenerateIncomeStatementRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GenerateIncomeStatementResponse>} Promise resolving to the response
     */
    async generateIncomeStatement(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/generate_income_statement", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * This API is applicable for Cross Border (CB) sellers only to get the detailed payout transaction data, both released and to-be released transaction can be found in here
     *
     * @param {GetBillingTransactionInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetBillingTransactionInfoResponse>} Promise resolving to the response
     */
    async getBillingTransactionInfo(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_billing_transaction_info", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this API to fetch the accounting detail of order.
     *
     * @param {GetEscrowDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetEscrowDetailResponse>} Promise resolving to the response
     */
    async getEscrowDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_escrow_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.order_income.order_adjustment.date"],
        });
    }
    /**
     * Use this API to fetch the details of order income by batch.
     *
     * @param {GetEscrowDetailBatchRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetEscrowDetailBatchResponse>} Promise resolving to the response
     */
    async getEscrowDetailBatch(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_escrow_detail_batch", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Use this API to fetch the accounting list of order.
     *
     * @param {GetEscrowListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetEscrowListResponse>} Promise resolving to the response
     */
    async getEscrowList(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_escrow_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.escrow_list.escrow_release_time"],
        });
    }
    /**
     * Retrieves detailed order-level income information across various income statuses for a specified time period. This API enables partners to display granular transaction-level income data consistent with Seller Center’s “Income Details” view, segmented by income status and payout stage.
     *
     * The API dynamically adapts data fields based on the seller’s shop type (Local or Cross Border) and the selected income status (e.g., Pending, To Release, Released).
     *
     * @param {GetIncomeDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetIncomeDetailResponse>} Promise resolving to the response
     */
    async getIncomeDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_income_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Retrieves a consolidated snapshot of the seller’s income amounts categorized by income status for a specified shop. This API provides a holistic overview similar to Seller Center’s “Income Overview” section, allowing external systems to reflect the same current payout view.
     *
     * Data is dynamically determined based on the shop type (Local or Cross Border) and the income status requested. Historical income results are not retrievable, providing consistent information as Seller Centre.
     *
     * @param {GetIncomeOverviewRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetIncomeOverviewResponse>} Promise resolving to the response
     */
    async getIncomeOverview(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_income_overview", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * To query income report status and provide file link if the income report is ready to be downloaded.
     *
     * @param {GetIncomeReportRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetIncomeReportResponse>} Promise resolving to the response
     */
    async getIncomeReport(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_income_report", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * To query income statement status and provide file link if the income statement is ready to be downloaded.
     *
     * @param {GetIncomeStatementRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetIncomeStatementResponse>} Promise resolving to the response
     */
    async getIncomeStatement(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_income_statement", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Get item installment tenures.Only for TH、TW.
     *
     * @param {GetItemInstallmentStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetItemInstallmentStatusResponse>} Promise resolving to the response
     */
    async getItemInstallmentStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_item_installment_status", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Obtain payment method (no authentication required)
     *
     * @param {GetPaymentMethodListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPaymentMethodListResponse>} Promise resolving to the response
     */
    async getPaymentMethodList(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_payment_method_list", {
            method: "GET",
            params: params,
            request: options,
        });
    }
    /**
     * This API is applicable for Cross Border (CB) sellers only to get the shop's payout data, such as the payout amount, currency, FX rate, the payout's associated order income and adjustment records etc.
     *
     * @param {GetPayoutDetailRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPayoutDetailResponse>} Promise resolving to the response
     */
    async getPayoutDetail(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_payout_detail", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.payout_list.payout_info.payout_time"],
        });
    }
    /**
     * This is a new API which applicable for Cross Border (CB) sellers only to get the shop's payout data, will be used for the original API v2.get_payout_details replacement, we provide data such as the payout amount, currency, FX rate, the payout's associated order income and adjustment records etc.
     *
     * @param {GetPayoutInfoRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetPayoutInfoResponse>} Promise resolving to the response
     */
    async getPayoutInfo(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_payout_info", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
            timestampPaths: ["response.payout_list.payout_time"],
        });
    }
    /**
     * Get the installment state of shop.
     *
     * @param {GetShopInstallmentStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetShopInstallmentStatusResponse>} Promise resolving to the response
     */
    async getShopInstallmentStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_shop_installment_status", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Use this API to get the transaction records of wallet. Only applicable for local shops
     *
     * @param {GetWalletTransactionListRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetWalletTransactionListResponse>} Promise resolving to the response
     */
    async getWalletTransactionList(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/get_wallet_transaction_list", {
            method: "GET",
            auth: true,
            params: params,
            request: options,
        });
    }
    /**
     * Set item installment.Only for TH、TW.
     *
     * @param {SetItemInstallmentStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetItemInstallmentStatusResponse>} Promise resolving to the response
     */
    async setItemInstallmentStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/set_item_installment_status", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
    /**
     * Sets the staging capability of shop level.
     *
     * @param {SetShopInstallmentStatusRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<SetShopInstallmentStatusResponse>} Promise resolving to the response
     */
    async setShopInstallmentStatus(params, options) {
        return ShopeeFetch.fetch(this.config, "/payment/set_shop_installment_status", {
            method: "POST",
            auth: true,
            body: params,
            request: options,
        });
    }
}
//# sourceMappingURL=payment.manager.js.map