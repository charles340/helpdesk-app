import 'server-only';
import { refresh } from 'next/cache';
import { z } from 'zod';
import { getDb, type Db } from '@/db';
import { formValues, type FormState } from '@/lib/form-state';
import { DomainError } from './errors';

/**
 * Runs a mutation from a server action, refreshes the page, and turns expected
 * errors into messages for the form. Unexpected errors still throw.
 */
export async function runMutation<T>(
  mutation: (db: Db) => Promise<T>,
  describe?: (result: T) => string | undefined,
): Promise<FormState> {
  let result: T;
  try {
    result = await mutation(await getDb());
  } catch (error) {
    return errorState(error);
  }
  refresh();
  return { ok: true, message: describe?.(result) };
}

/** The form state for an expected error. Any other error is rethrown. */
export function errorState(error: unknown): FormState {
  if (!(error instanceof DomainError)) throw error;
  return error.field
    ? { fieldErrors: { [error.field]: [error.message] } }
    : { error: error.message };
}

/** The form state for input that failed validation, with what was typed. */
export function invalidState(error: z.ZodError, formData: FormData): FormState {
  return {
    fieldErrors: z.flattenError(error).fieldErrors,
    values: formValues(formData),
  };
}
