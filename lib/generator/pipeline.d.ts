export type StageValidator = (stageRoot: string, outputs: string[]) => void;
export declare function validateStage(stageRoot: string, outputs: string[]): void;
/** Commit a validated batch with rollback if a filesystem operation fails. */
export declare function publishOutputs(repoRoot: string, stageRoot: string, outputs: string[], stale: string[]): void;
/** Parse and validate everything before replacing any checkout files. */
export declare function generateRepository(repoRoot: string, validate?: StageValidator): string[];
