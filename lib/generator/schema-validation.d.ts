import { SpecFieldNode } from "./types.js";
export interface InputSchema {
    method: 1 | 2;
    api_type?: string;
    path?: string;
    api_name?: string;
    define?: string | {
        content?: string;
    };
    params?: {
        request_params?: SpecFieldNode[];
        response_params?: SpecFieldNode[];
    };
}
/** Validate the parts of Shopee documentation consumed by generation. */
export declare function validateSchema(value: unknown): asserts value is InputSchema;
