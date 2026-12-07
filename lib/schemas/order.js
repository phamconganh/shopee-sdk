// NOTE: This file is auto-generated. Do not edit directly.
/**
 * Enum generated for field GetBookingDetailRequestResponseOptionalFields
 */
export var GetBookingDetailRequestResponseOptionalFields;
(function (GetBookingDetailRequestResponseOptionalFields) {
    GetBookingDetailRequestResponseOptionalFields["ITEM_LIST"] = "item_list";
    GetBookingDetailRequestResponseOptionalFields["CANCEL_BY"] = "cancel_by";
    GetBookingDetailRequestResponseOptionalFields["CANCEL_REASON"] = "cancel_reason";
    GetBookingDetailRequestResponseOptionalFields["FULFILLMENT_FLAG"] = "fulfillment_flag";
    GetBookingDetailRequestResponseOptionalFields["PICKUP_DONE_TIME"] = "pickup_done_time";
    GetBookingDetailRequestResponseOptionalFields["SHIPPING_CARRIER"] = "shipping_carrier";
    GetBookingDetailRequestResponseOptionalFields["RECIPIENT_ADDRESS"] = "recipient_address";
    GetBookingDetailRequestResponseOptionalFields["DROPSHIPPER"] = "dropshipper";
    GetBookingDetailRequestResponseOptionalFields["DROPSHIPPER_PHONE"] = "dropshipper_phone";
})(GetBookingDetailRequestResponseOptionalFields || (GetBookingDetailRequestResponseOptionalFields = {}));
/**
 * Enum generated for field BookingStatus
 */
export var BookingStatus;
(function (BookingStatus) {
    BookingStatus["READY_TO_SHIP"] = "READY_TO_SHIP";
    BookingStatus["PROCESSED"] = "PROCESSED";
    BookingStatus["SHIPPED"] = "SHIPPED";
    BookingStatus["CANCELLED"] = "CANCELLED";
    BookingStatus["MATCHED"] = "MATCHED";
})(BookingStatus || (BookingStatus = {}));
/**
 * Enum generated for field MatchStatus
 */
export var MatchStatus;
(function (MatchStatus) {
    MatchStatus["MATCH_PENDING"] = "MATCH_PENDING";
    MatchStatus["MATCH_SUCCESSFUL"] = "MATCH_SUCCESSFUL";
    MatchStatus["MATCH_FAILED"] = "MATCH_FAILED";
})(MatchStatus || (MatchStatus = {}));
/**
 * Enum generated for field Town
 */
export var Town;
(function (Town) {
    Town["AND"] = "and";
    Town["OR"] = "or";
})(Town || (Town = {}));
/**
 * Enum generated for field District
 */
export var District;
(function (District) {
    District["AND"] = "and";
    District["OR"] = "or";
})(District || (District = {}));
/**
 * Enum generated for field City
 */
export var City;
(function (City) {
    City["AND"] = "and";
    City["OR"] = "or";
})(City || (City = {}));
/**
 * Enum generated for field State
 */
export var State;
(function (State) {
    State["STATE"] = "state";
    State["PROVINCE"] = "province";
})(State || (State = {}));
/**
 * Enum generated for field TimeRangeField
 */
export var TimeRangeField;
(function (TimeRangeField) {
    TimeRangeField["CREATE_TIME"] = "create_time";
    TimeRangeField["UPDATE_TIME"] = "update_time";
})(TimeRangeField || (TimeRangeField = {}));
/**
 * Enum generated for field GetOrderDetailRequestResponseOptionalFields
 */
export var GetOrderDetailRequestResponseOptionalFields;
(function (GetOrderDetailRequestResponseOptionalFields) {
    GetOrderDetailRequestResponseOptionalFields["BUYER_USER_ID"] = "buyer_user_id";
    GetOrderDetailRequestResponseOptionalFields["BUYER_USERNAME"] = "buyer_username";
    GetOrderDetailRequestResponseOptionalFields["ESTIMATED_SHIPPING_FEE"] = "estimated_shipping_fee";
    GetOrderDetailRequestResponseOptionalFields["RECIPIENT_ADDRESS"] = "recipient_address";
    GetOrderDetailRequestResponseOptionalFields["ACTUAL_SHIPPING_FEE"] = "actual_shipping_fee";
    GetOrderDetailRequestResponseOptionalFields["GOODS_TO_DECLARE"] = "goods_to_declare";
    GetOrderDetailRequestResponseOptionalFields["NOTE"] = "note";
    GetOrderDetailRequestResponseOptionalFields["NOTE_UPDATE_TIME"] = "note_update_time";
    GetOrderDetailRequestResponseOptionalFields["ITEM_LIST"] = "item_list";
    GetOrderDetailRequestResponseOptionalFields["PAY_TIME"] = "pay_time";
    GetOrderDetailRequestResponseOptionalFields["DROPSHIPPER"] = "dropshipper";
    GetOrderDetailRequestResponseOptionalFields["DROPSHIPPER_PHONE"] = "dropshipper_phone";
    GetOrderDetailRequestResponseOptionalFields["SPLIT_UP"] = "split_up";
    GetOrderDetailRequestResponseOptionalFields["BUYER_CANCEL_REASON"] = "buyer_cancel_reason";
    GetOrderDetailRequestResponseOptionalFields["CANCEL_BY"] = "cancel_by";
    GetOrderDetailRequestResponseOptionalFields["CANCEL_REASON"] = "cancel_reason";
    GetOrderDetailRequestResponseOptionalFields["ACTUAL_SHIPPING_FEE_CONFIRMED"] = "actual_shipping_fee_confirmed";
    GetOrderDetailRequestResponseOptionalFields["BUYER_CPF_ID"] = "buyer_cpf_id";
    GetOrderDetailRequestResponseOptionalFields["FULFILLMENT_FLAG"] = "fulfillment_flag";
    GetOrderDetailRequestResponseOptionalFields["PICKUP_DONE_TIME"] = "pickup_done_time";
    GetOrderDetailRequestResponseOptionalFields["PACKAGE_LIST"] = "package_list";
    GetOrderDetailRequestResponseOptionalFields["SHIPPING_CARRIER"] = "shipping_carrier";
    GetOrderDetailRequestResponseOptionalFields["PAYMENT_METHOD"] = "payment_method";
    GetOrderDetailRequestResponseOptionalFields["TOTAL_AMOUNT"] = "total_amount";
    GetOrderDetailRequestResponseOptionalFields["INVOICE_DATA"] = "invoice_data";
    GetOrderDetailRequestResponseOptionalFields["ORDER_CHARGEABLE_WEIGHT_GRAM"] = "order_chargeable_weight_gram";
    GetOrderDetailRequestResponseOptionalFields["RETURN_REQUEST_DUE_DATE"] = "return_request_due_date";
    GetOrderDetailRequestResponseOptionalFields["EDT"] = "edt";
    GetOrderDetailRequestResponseOptionalFields["PAYMENT_INFO"] = "payment_info";
    GetOrderDetailRequestResponseOptionalFields["INTERNATIONAL_LABEL"] = "international_label";
})(GetOrderDetailRequestResponseOptionalFields || (GetOrderDetailRequestResponseOptionalFields = {}));
/**
 * Enum generated for field WarehouseId
 */
export var WarehouseId;
(function (WarehouseId) {
    WarehouseId["LOCATED"] = "located";
    WarehouseId["STORED"] = "stored";
})(WarehouseId || (WarehouseId = {}));
/**
 * Enum generated for field MappingType
 */
export var MappingType;
(function (MappingType) {
    MappingType["STRUCTURE"] = "structure";
    MappingType["TYPE"] = "type";
})(MappingType || (MappingType = {}));
/**
 * Enum generated for field PrescriptionImages
 */
export var PrescriptionImages;
(function (PrescriptionImages) {
    PrescriptionImages["ID"] = "id";
    PrescriptionImages["FILE"] = "file";
})(PrescriptionImages || (PrescriptionImages = {}));
/**
 * Enum generated for field GetOrderListRequestOrderStatus
 */
export var GetOrderListRequestOrderStatus;
(function (GetOrderListRequestOrderStatus) {
    GetOrderListRequestOrderStatus["UNPAID"] = "UNPAID";
    GetOrderListRequestOrderStatus["READY_TO_SHIP"] = "READY_TO_SHIP";
    GetOrderListRequestOrderStatus["PROCESSED"] = "PROCESSED";
    GetOrderListRequestOrderStatus["SHIPPED"] = "SHIPPED";
    GetOrderListRequestOrderStatus["COMPLETED"] = "COMPLETED";
    GetOrderListRequestOrderStatus["IN_CANCEL"] = "IN_CANCEL";
    GetOrderListRequestOrderStatus["CANCELLED"] = "CANCELLED";
    GetOrderListRequestOrderStatus["INVOICE_PENDING"] = "INVOICE_PENDING";
})(GetOrderListRequestOrderStatus || (GetOrderListRequestOrderStatus = {}));
/**
 * Enum generated for field GetOrderListResponseResponseOrderListOrderStatus
 */
export var GetOrderListResponseResponseOrderListOrderStatus;
(function (GetOrderListResponseResponseOrderListOrderStatus) {
    GetOrderListResponseResponseOrderListOrderStatus["UNPAID"] = "UNPAID";
    GetOrderListResponseResponseOrderListOrderStatus["READY_TO_SHIP"] = "READY_TO_SHIP";
    GetOrderListResponseResponseOrderListOrderStatus["PROCESSED"] = "PROCESSED";
    GetOrderListResponseResponseOrderListOrderStatus["SHIPPED"] = "SHIPPED";
    GetOrderListResponseResponseOrderListOrderStatus["COMPLETED"] = "COMPLETED";
    GetOrderListResponseResponseOrderListOrderStatus["IN_CANCEL"] = "IN_CANCEL";
    GetOrderListResponseResponseOrderListOrderStatus["CANCELLED"] = "CANCELLED";
})(GetOrderListResponseResponseOrderListOrderStatus || (GetOrderListResponseResponseOrderListOrderStatus = {}));
//# sourceMappingURL=order.js.map