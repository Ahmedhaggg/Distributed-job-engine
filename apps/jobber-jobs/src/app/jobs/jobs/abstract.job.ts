export abstract class AbstractJob {
  abstract execute(data?: unknown): Promise<void>;
}
