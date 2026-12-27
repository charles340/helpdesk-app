/** What a server action returns to a form that uses useActionState. */
export type FormState =
  | {
      ok?: boolean;
      error?: string;
      /** Shown as a success toast. */
      message?: string;
      fieldErrors?: Record<string, string[] | undefined>;
      /**
       * What was typed, sent back when the form is rejected. React clears a
       * form once its action has run, so the fields use these as defaults.
       */
      values?: Record<string, string>;
    }
  | undefined;

/** A server action as useActionState calls it. */
export type FormAction = (
  state: FormState,
  formData: FormData,
) => Promise<FormState>;

/** The text fields of a submitted form, without the fields React adds itself. */
export function formValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  formData.forEach((value, name) => {
    if (typeof value === 'string' && !name.startsWith('$ACTION')) {
      values[name] = value;
    }
  });
  return values;
}
