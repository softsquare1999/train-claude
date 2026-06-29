import { Directive, Input, OnInit, inject } from '@angular/core';
import { Button } from 'primeng/button';

/**
 * Button type by usage meaning — the directive sets severity/outlined automatically
 * so button colors are standardized across the system without needing to remember which button uses which color
 */
export type AppButtonAction =
  | 'cancel'   // cancel    → red (outlined)
  | 'delete'   // delete    → red (outlined)
  | 'export'   // export    → info blue
  | 'save'     // save      → primary
  | 'confirm'  // confirm   → primary
  | 'search'   // search    → primary
  | 'add'      // add       → primary (blue)
  | 'back';    // back      → gray (outlined)

interface ActionPreset {
  severity?: 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
  outlined?: boolean;
  /** standard icon — used when no icon is specified on the button itself */
  icon?: string;
}

const ACTION_PRESETS: Record<AppButtonAction, ActionPreset> = {
  cancel:  { severity: 'danger',    outlined: true, icon: 'pi pi-times' },
  delete:  { severity: 'danger',    outlined: true, icon: 'pi pi-trash' },
  export:  { severity: 'info',                      icon: 'pi pi-file-export' },
  save:    { severity: 'primary',                   icon: 'pi pi-save' },
  confirm: { severity: 'primary',                   icon: 'pi pi-check' },
  search:  { severity: 'primary',                   icon: 'pi pi-search' },
  add:     { severity: 'primary',                   icon: 'pi pi-plus' },
  back:    { severity: 'secondary', outlined: true, icon: 'pi pi-undo' },
};

/**
 * appAction — sets button color/style by type automatically
 *
 *   <p-button appAction="cancel" label="Cancel" />   → red outlined
 *   <p-button appAction="delete" label="Delete" />        → red outlined
 *   <p-button appAction="export" label="Export" />    → info blue
 *
 * If severity/outlined is specified on p-button, it is treated as an intentional override
 */
@Directive({
  selector: 'p-button[appAction]',
  standalone: true,
})
export class ButtonActionDirective implements OnInit {
  @Input('appAction') action!: AppButtonAction;
  private readonly button = inject(Button);

  ngOnInit(): void {
    try {
      const preset = ACTION_PRESETS[this.action];
      if (!preset) {
        console.warn(`[appAction] ไม่รู้จักชนิดปุ่ม "${this.action}"`);
        return;
      }
      if (preset.severity !== undefined) this.button.severity = preset.severity;
      if (preset.outlined !== undefined) this.button.outlined = preset.outlined;
      if (preset.icon && !this.button.icon) this.button.icon = preset.icon;
    } catch (error) {
      console.error('ButtonActionDirective.ngOnInit failed', error);
    }
  }
}
