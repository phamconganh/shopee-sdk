export class ShopeeSdkError extends Error {
    constructor(message, options) {
        super(message, options);
        this.name = "ShopeeSdkError";
    }
}
function readString(data, key) {
    if (data && typeof data === "object" && key in data) {
        const value = data[key];
        return typeof value === "string" ? value : undefined;
    }
    return undefined;
}
/** The Shopee API answered with a JSON error payload (`error` field set). */
export class ShopeeApiError extends Error {
    status;
    data;
    /** Shopee error code from the response, e.g. `error_param` or `error_rate_limit`. */
    error;
    /** Human readable message returned by Shopee. */
    apiMessage;
    /** Shopee request id, useful when contacting Shopee support. */
    requestId;
    constructor(status, data, options) {
        super(`API Error: ${status} - ${JSON.stringify(data)}`, options);
        this.name = "ShopeeApiError";
        this.status = status;
        this.data = data;
        this.error = readString(data, "error");
        this.apiMessage = readString(data, "message");
        this.requestId = readString(data, "request_id");
    }
}
/** The request could not be completed (DNS, connection reset, TLS, ...). */
export class ShopeeNetworkError extends ShopeeSdkError {
    constructor(message, options) {
        super(message, options);
        this.name = "ShopeeNetworkError";
    }
}
/** The request exceeded the configured `timeout_ms`. */
export class ShopeeTimeoutError extends ShopeeNetworkError {
    timeoutMs;
    constructor(timeoutMs, options) {
        super(`Request timed out after ${timeoutMs}ms`, options);
        this.name = "ShopeeTimeoutError";
        this.timeoutMs = timeoutMs;
    }
}
/** The server answered with a response the SDK cannot interpret (e.g. an HTML 502 page). */
export class ShopeeHttpError extends ShopeeSdkError {
    status;
    contentType;
    body;
    constructor(message, details, options) {
        super(message, options);
        this.name = "ShopeeHttpError";
        this.status = details.status;
        this.contentType = details.contentType;
        this.body = details.body;
    }
}
//# sourceMappingURL=errors.js.map