import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { MessageService } from '@app/core/message.service';
import { ContentType, ReportParam, ReportService } from '@app/shared/services/report.service';
import { Demo01Enum } from './demo01.interface';

@Component({
  selector: 'app-demo01',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    CardModule,
    ButtonModule,
    DatePickerModule,
    InputTextModule,
  ],
  templateUrl: './demo01.component.html',
  styleUrl: './demo01.component.scss',
})
export class Demo01Component implements OnInit {
  reportForm!: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    private readonly ms: MessageService,
    private readonly report: ReportService,
  ) { }

  ngOnInit(): void {
    try {
      this.buildForm();
    } catch (error) {
      console.error('Demo01Component.ngOnInit failed', error);
    }
  }

  buildForm(): void {
    try {
      this.reportForm = this.fb.group({
        dateFrom: [null, [Validators.required]],
        dateTo: [null, [Validators.required]],
      });
    } catch (error) {
      console.error('Demo01Component.buildForm failed', error);
      throw error;
    }
  }

  get formValue(): Record<string, unknown> {
    try {
      return this.reportForm.getRawValue();
    } catch (error) {
      console.error('Demo01Component.formValue failed', error);
      return {};
    }
  }

  downloadReport(): void {
    try {
      this.reportForm.markAllAsTouched();
      if (this.reportForm.invalid) {
        this.ms.warning('message.PleaseFillAllRequire');
        return;
      }

      const raw = this.reportForm.getRawValue();
      const reportParam: ReportParam = {
        module: Demo01Enum.MODULE,
        reportName: Demo01Enum.REPORT_NAME,
        autoLoadLabel: Demo01Enum.AUTO_LOAD_LABEL,
        exportType: ContentType.PDF,
        fileName: Demo01Enum.FILE_NAME,
        paramsJson: {
          dateFrom: this.report.formatDate(raw.dateFrom),
          dateTo: this.report.formatDate(raw.dateTo),
        },
      };

      this.report.downloadReport(reportParam).subscribe();
    } catch (error) {
      console.error('Demo01Component.downloadReport failed', error);
    }
  }
}
