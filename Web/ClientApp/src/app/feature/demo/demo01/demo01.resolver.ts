import { ResolveFn } from '@angular/router';

export const demo01Resolver: ResolveFn<boolean> = () => {
  try {
    return true;
  } catch (error) {
    console.error('demo01Resolver failed', error);
    return false;
  }
};
