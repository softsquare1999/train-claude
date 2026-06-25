import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { markTouchedAndScroll } from '../../../../shared/utils/form-validation.util';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TreeSelectModule } from 'primeng/treeselect';
import { DatePickerModule } from 'primeng/datepicker';
import { InputOtpModule } from 'primeng/inputotp';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { ListboxModule } from 'primeng/listbox';
import { DialogModule } from 'primeng/dialog';
import { TreeNode } from 'primeng/api';

import { CardComponent } from '../../../../shared/components/card/card.component';
import { TextboxComponent } from '../../../../shared/components/textbox/textbox.component';
import { TextareaComponent } from '../../../../shared/components/textarea/textarea.component';
import { InputNumberComponent } from '../../../../shared/components/inputnumber/inputnumber.component';
import { SelectComponent } from '../../../../shared/components/select/select.component';
import { RadioButtonComponent } from '../../../../shared/components/radiobutton/radiobutton.component';
import { CheckboxComponent } from '../../../../shared/components/checkbox/checkbox.component';
import { ToggleSwitchComponent } from '../../../../shared/components/toggleswitch/toggleswitch.component';
import { SelectButtonComponent } from '../../../../shared/components/selectbutton/selectbutton.component';
import { ToggleButtonComponent } from '../../../../shared/components/togglebutton/togglebutton.component';
import { DatePickerComponent } from '../../../../shared/components/datepicker/datepicker.component';
import { MultiSelectComponent } from '../../../../shared/components/multiselect/multiselect.component';
import { PasswordComponent } from '../../../../shared/components/password/password.component';
import { InputMaskComponent } from '../../../../shared/components/inputmask/inputmask.component';
import { FileUploadComponent } from '../../../../shared/components/fileupload/fileupload.component';
import { FileAttachmentComponent } from '../../../../shared/components/file-attachment/file-attachment.component';

@Component({
  selector: 'app-demo-form-tab',
  standalone: true,
  imports: [
    JsonPipe, FormsModule, ReactiveFormsModule,
    ButtonModule, InputTextModule, TreeSelectModule, DatePickerModule,
    InputOtpModule, IconFieldModule, InputIconModule, FloatLabelModule,
    InputGroupModule, InputGroupAddonModule, ListboxModule, DialogModule,
    CardComponent, TextboxComponent, TextareaComponent, InputNumberComponent,
    SelectComponent, RadioButtonComponent, CheckboxComponent, ToggleSwitchComponent,
    SelectButtonComponent, ToggleButtonComponent, DatePickerComponent, MultiSelectComponent,
    PasswordComponent, InputMaskComponent, FileUploadComponent, FileAttachmentComponent,
  ],
  templateUrl: './form-tab.component.html',
})
export class DemoFormTabComponent {
  private readonly fb = inject(FormBuilder);

  /** Validate form: touch every field + scroll to the first invalid one (scoped to the card whose button was clicked) */
  validateSection(form: AbstractControl, ev: Event): void {
    const card = (ev.target as HTMLElement | null)?.closest('app-card') as HTMLElement | null;
    markTouchedAndScroll(form, card);
  }

  form = this.fb.group({
    select: [null as string | null, Validators.required],
  });

  textboxForm = this.fb.group({
    name:  ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.email]],
    code:  ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9_-]+$/)]],
  });

  sharedForm = this.fb.group({
    department: [null as string | null, [Validators.required]],
    gender:     [null as string | null, [Validators.required]],
    active:     [false,                 [Validators.requiredTrue]],
    status:     [false],
    priority:   [null as string | null],
    notify:     [false],
    startDate:  [null as Date | null,   [Validators.required]],
    endDate:    [null as Date | null],
  });

  textareaForm = this.fb.group({
    remark:  ['', [Validators.required]],
    address: [''],
  });

  numberForm = this.fb.group({
    qty:    [null as number | null, [Validators.required]],
    price:  [null as number | null],
    amount: [null as number | null],
  });

  // app-password / app-inputmask / app-fileupload (new shared wrappers)
  newForm = this.fb.group({
    password: ['',                   [Validators.required, Validators.minLength(8)]],
    phone:    ['',                   [Validators.required]],
    idCard:   [''],
    attachment: [[] as File[],       [Validators.required]],
  });

  // app-file-attachment demo
  attachmentFiles: File[] = [];
  dialogAttachFiles: File[] = [];
  attachDialogVisible = false;

  textValue = '';
  textareaValue = '';
  numberValue = 42;
  otpValue = '';
  dateValue: Date | null = null;
  dateRangeValue: Date[] | null = null;
  timeValue: Date | null = null;
  selectValue: string | null = null;
  multiSelectValue: string[] = [];
  listboxValue: string | null = null;
  treeSelectValue: unknown = null;

  commonOptions = [
    { label: '001 : ตัวเลือกที่ 1', value: 'A' },
    { label: '002 : ตัวเลือกที่ 2', value: 'B' },
    { label: '003 : ตัวเลือกที่ 3', value: 'C' },
    { label: '004 : ตัวเลือกที่ 4', value: 'D' },
  ];

  genderOptions = [
    { label: 'ชาย', value: 'M' },
    { label: 'หญิง', value: 'F' },
    { label: 'อื่นๆ', value: 'O' },
  ];

  treeSelectNodes: TreeNode[] = [
    { label: 'Documents', icon: 'pi pi-folder', children: [
      { label: 'Work', icon: 'pi pi-folder', children: [
        { label: 'Report.xlsx', icon: 'pi pi-file' },
        { label: 'Budget.xlsx', icon: 'pi pi-file' },
      ]},
      { label: 'Personal', icon: 'pi pi-folder' },
    ]},
    { label: 'Pictures', icon: 'pi pi-images' },
  ];
}
