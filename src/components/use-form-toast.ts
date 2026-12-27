import { useEffect } from 'react';
import { toast } from 'sonner';
import type { FormState } from '@/lib/form-state';

/** Shows an action's error, or its success message, as a toast. */
export function useFormToast(state: FormState) {
  useEffect(() => {
    if (state?.error) toast.error(state.error);
    else if (state?.message) toast.success(state.message);
  }, [state]);
}
