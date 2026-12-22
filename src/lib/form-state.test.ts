import { describe, expect, it } from 'vitest';
import { formValues } from './form-state';

describe('formValues', () => {
  it('returns the text fields by name', () => {
    const form = new FormData();
    form.set('title', 'Printer jams');
    form.set('priority', 'high');
    expect(formValues(form)).toEqual({
      title: 'Printer jams',
      priority: 'high',
    });
  });

  it("leaves out React's own fields and uploaded files", () => {
    const form = new FormData();
    form.set('$ACTION_ID_abc', '');
    form.set('body', 'Still broken');
    form.set('attachment', new Blob(['x']), 'note.txt');
    expect(formValues(form)).toEqual({ body: 'Still broken' });
  });
});
