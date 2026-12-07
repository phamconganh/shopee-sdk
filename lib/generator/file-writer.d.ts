import { EndpointSpec } from "./types.js";
import { AstBuilder } from "./ast-builder.js";
/** Owns generated files completely. Handwritten code belongs outside these outputs. */
export declare class FileWriter {
    private astBuilder;
    private printer;
    constructor(astBuilder: AstBuilder);
    writeSchemaFile(filePath: string, specs: EndpointSpec[]): void;
    writeManagerFile(filePath: string, specs: EndpointSpec[], moduleName: string): void;
    private print;
    private write;
}
