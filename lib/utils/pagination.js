/**
 * Helpers for walking paginated Shopee endpoints.
 *
 * Shopee uses three pagination styles:
 * - cursor: request `cursor`, response `more` + `next_cursor` (e.g. `order.getOrderList`)
 * - offset: request `offset`, response `has_next_page` + `next_offset` (e.g. `product.getItemList`)
 * - page number: request `page_no`, response `more` (e.g. `returns.getReturnList`)
 *
 * @example
 * ```ts
 * for await (const order of paginate(
 *   (params) => sdk.order.getOrderList(params),
 *   { time_range_field: "create_time", time_from, time_to, page_size: 100 },
 *   { items: (res) => res.response?.order_list, next: nextByCursor() }
 * )) {
 *   console.log(order.order_sn);
 * }
 * ```
 */
function responseBody(response) {
    if (response && typeof response === "object" && "response" in response) {
        const body = response.response;
        if (body && typeof body === "object")
            return body;
    }
    return undefined;
}
/** Yields every page response, following `next` until it returns `undefined`. */
export async function* paginatePages(fetchPage, params, options) {
    let current = params;
    let pages = 0;
    while (current !== undefined) {
        if (options.max_pages !== undefined && pages >= options.max_pages)
            return;
        const response = await fetchPage(current);
        pages += 1;
        yield response;
        current = options.next(response, current);
    }
}
/** Yields every item across all pages. */
export async function* paginate(fetchPage, params, options) {
    for await (const page of paginatePages(fetchPage, params, options)) {
        const items = options.items(page);
        if (items)
            yield* items;
    }
}
/** Cursor pagination: `more` + `next_cursor` in the response, `cursor` in the request. */
export function nextByCursor(fields = {}) {
    const { param = "cursor", nextCursor = "next_cursor", more = "more" } = fields;
    return (response, params) => {
        const body = responseBody(response);
        const cursor = body?.[nextCursor];
        const current = params[param];
        if (!body?.[more] || typeof cursor !== "string" || cursor === "" || cursor === current) {
            return undefined;
        }
        return { ...params, [param]: cursor };
    };
}
/** Offset pagination: `has_next_page` + `next_offset` in the response, `offset` in the request. */
export function nextByOffset(fields = {}) {
    const { param = "offset", nextOffset = "next_offset", hasNext = "has_next_page" } = fields;
    return (response, params) => {
        const body = responseBody(response);
        const offset = body?.[nextOffset];
        const current = params[param] ?? 0;
        if (!body?.[hasNext] || typeof offset !== "number" || offset <= current) {
            return undefined;
        }
        return { ...params, [param]: offset };
    };
}
/** Page-number pagination: `more` in the response, `page_no` (1-based) in the request. */
export function nextByPageNo(fields = {}) {
    const { param = "page_no", more = "more" } = fields;
    return (response, params) => {
        const body = responseBody(response);
        if (!body?.[more])
            return undefined;
        const current = Number(params[param] ?? 1);
        return { ...params, [param]: current + 1 };
    };
}
//# sourceMappingURL=pagination.js.map