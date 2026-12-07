import type { AuthType } from "../schemas/fetch.js";
export type { AuthType };
export interface SpecFieldNode {
    name?: string;
    type?: string;
    required?: boolean | string | null;
    description?: string;
    sample?: unknown;
    children?: SpecFieldNode[];
}
export interface NormalizedParam {
    name: string;
    type: string;
    description: string;
    optional: boolean;
    sample?: unknown;
    children?: NormalizedParam[];
    enum?: ParsedEnum;
}
export interface ParsedEnumMember {
    name: string;
    value: string | number;
    description?: string;
}
export interface ParsedEnum {
    name: string;
    type: "string" | "number";
    members: ParsedEnumMember[];
}
export interface EndpointSpec {
    apiName: string;
    moduleName: string;
    endpointName: string;
    method: "GET" | "POST";
    path: string;
    auth: AuthType;
    description: string;
    requestParams: NormalizedParam[];
    responseParams: NormalizedParam[];
    enums: ParsedEnum[];
    timestampPaths: string[];
}
export declare function toPascalCase(str: string): string;
export declare function toCamelCase(str: string): string;
export declare function getManagerClassName(moduleName: string): string;
export declare function getSdkPropertyName(moduleName: string): string;
/** Remove documentation annotations from endpoint filenames. */
export declare function normalizeSchemaName(name: string): string;
