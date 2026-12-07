import { toPascalCase } from "./types.js";
function enumKey(value) {
    return JSON.stringify([value.type, value.members.map((m) => [m.name, m.value]).sort()]);
}
/** Share identical enums within a module; qualify incompatible definitions by field path. */
export function resolveEnumNames(specs) {
    const definitions = new Map();
    for (const spec of specs) {
        for (const value of spec.enums) {
            const keys = definitions.get(value.name) ?? new Set();
            keys.add(enumKey(value));
            definitions.set(value.name, keys);
        }
    }
    const resolved = new Map();
    for (const spec of specs) {
        const visit = (params, context) => {
            for (const param of params) {
                const fieldContext = context + toPascalCase(param.name);
                if (param.enum) {
                    const value = param.enum;
                    const originalName = value.name;
                    const name = definitions.get(originalName).size > 1 ? fieldContext : originalName;
                    const key = enumKey(value);
                    if (resolved.has(name) && resolved.get(name) !== key) {
                        throw new Error(`Conflicting enum definitions for ${name} in ${spec.apiName}`);
                    }
                    resolved.set(name, key);
                    value.name = name;
                    param.type = name;
                }
                if (param.children)
                    visit(param.children, fieldContext);
            }
        };
        visit(spec.requestParams, `${toPascalCase(spec.endpointName)}Request`);
        visit(spec.responseParams, `${toPascalCase(spec.endpointName)}Response`);
    }
}
//# sourceMappingURL=enum-resolver.js.map