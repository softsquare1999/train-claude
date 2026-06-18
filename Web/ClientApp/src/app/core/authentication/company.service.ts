import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export class Company {
  value = '';
  text = '';
  isDefault = true;
}

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private readonly companySubject = new BehaviorSubject<Company>({
    value: '',
    text: 'Default',
    isDefault: true,
  });

  companies: Company[] = [];
  company: Observable<Company> = this.companySubject.asObservable();

  init(): void {
    try {
      const defaultCompany = { value: '', text: 'Default', isDefault: true };
      this.companies = [defaultCompany];
      this.companySubject.next(defaultCompany);
    } catch (error) {
      console.error('CompanyService.init failed', error);
      throw error;
    }
  }

  changeCompany(company: Company): void {
    try {
      this.companySubject.next(company);
    } catch (error) {
      console.error('CompanyService.changeCompany failed', error);
      throw error;
    }
  }
}
