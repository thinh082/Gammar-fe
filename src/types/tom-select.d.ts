declare module "tom-select" {
  interface TomSelectOptions {
    valueField?: string;
    labelField?: string;
    searchField?: string | string[];
    create?: boolean;
    maxItems?: number;
    placeholder?: string;
    onChange?: (value: string) => void;
    render?: Record<string, (data: Record<string, unknown>, escape: (s: string) => string) => string>;
    [key: string]: unknown;
  }

  class TomSelect {
    constructor(el: string | HTMLElement, options?: TomSelectOptions);
    destroy(): void;
    getValue(): string;
    setValue(value: string, silent?: boolean): void;
    clear(): void;
    clearOptions(): void;
    addOption(data: Record<string, unknown>): void;
    removeOption(value: string): void;
  }

  export default TomSelect;
}
