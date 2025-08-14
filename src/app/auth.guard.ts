import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const user = localStorage.getItem('user');  // Check for a user key

  if (user) {
    return true;
  } else {
    router.navigate(['/login']);  // Redirect if not logged in
    return false;
  }
};
