// Barrel — shared/components
// Shortens imports, e.g.:  import { TextboxComponent, SelectComponent } from '@app/shared/components';

export { CardComponent } from './card/card.component';
export { ProgramTitleComponent } from './program-title/program-title.component';
export { ToolbarComponent } from './toolbar/toolbar.component';
export { NoDataComponent } from './no-data/no-data.component';
export { PageHeaderComponent } from './page-header/page-header.component';
export { DadLoadingComponent } from './loading/dad-loading.component';
export { DadLoadingOverlayComponent } from './loading/dad-loading-overlay.component';

// directives
export { TableDefaultsDirective } from '../directives/table-defaults.directive';
export { ButtonActionDirective } from '../directives/button-action.directive';
export type { AppButtonAction } from '../directives/button-action.directive';
export { ValidateOnSubmitDirective } from '../directives/validate-on-submit.directive';

// utils
export { scrollToFirstInvalid, markTouchedAndScroll } from '../utils/form-validation.util';

// Form controls (ControlValueAccessor)
export { TextboxComponent } from './textbox/textbox.component';
export { TextareaComponent } from './textarea/textarea.component';
export { InputNumberComponent } from './inputnumber/inputnumber.component';
export { PasswordComponent } from './password/password.component';
export { InputMaskComponent } from './inputmask/inputmask.component';
export { SelectComponent } from './select/select.component';
export { MultiSelectComponent } from './multiselect/multiselect.component';
export { RadioButtonComponent } from './radiobutton/radiobutton.component';
export { CheckboxComponent } from './checkbox/checkbox.component';
export { ToggleSwitchComponent } from './toggleswitch/toggleswitch.component';
export { ToggleButtonComponent } from './togglebutton/togglebutton.component';
export { SelectButtonComponent } from './selectbutton/selectbutton.component';
export { DatePickerComponent } from './datepicker/datepicker.component';
export { FileUploadComponent } from './fileupload/fileupload.component';
export { FileAttachmentComponent } from './file-attachment/file-attachment.component';
export type { AttachmentItem, ExistingAttachment } from './file-attachment/file-attachment.component';
