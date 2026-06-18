/**
 * Extends PrimeNG ButtonSeverity with DAD brand accent (Mustard Gold).
 * Runtime: PrimeNG adds class `p-button-accent` when severity="accent".
 */
export {};

declare module 'primeng/types/button' {
  export type ButtonSeverity =
    | 'success'
    | 'info'
    | 'warn'
    | 'danger'
    | 'help'
    | 'primary'
    | 'secondary'
    | 'contrast'
    | 'accent'
    | null
    | undefined;
}
