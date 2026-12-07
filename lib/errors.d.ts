export declare class ShopeeSdkError extends Error {
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
/** The Shopee API answered with a JSON error payload (`error` field set). */
export declare class ShopeeApiError extends Error {
    readonly status: number;
    readonly data: unknown;
    /** Shopee error code from the response, e.g. `error_param` or `error_rate_limit`. */
    readonly error?: string;
    /** Human readable message returned by Shopee. */
    readonly apiMessage?: string;
    /** Shopee request id, useful when contacting Shopee support. */
    readonly requestId?: string;
    constructor(status: number, data: unknown, options?: {
        cause?: unknown;
    });
}
/** The request could not be completed (DNS, connection reset, TLS, ...). */
export declare class ShopeeNetworkError extends ShopeeSdkError {
    constructor(message: string, options?: {
        cause?: unknown;
    });
}
/** The request exceeded the configured `timeout_ms`. */
export declare class ShopeeTimeoutError extends ShopeeNetworkError {
    readonly timeoutMs: number;
    constructor(timeoutMs: number, options?: {
        cause?: unknown;
    });
}
/** The server answered with a response the SDK cannot interpret (e.g. an HTML 502 page). */
export declare class ShopeeHttpError extends ShopeeSdkError {
    readonly status: number;
    readonly contentType: string;
    readonly body: string;
    constructor(message: string, details: {
        status: number;
        contentType: string;
        body: string;
    }, options?: {
        cause?: unknown;
    });
}
