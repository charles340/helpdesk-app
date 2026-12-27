'use client';

import { useActionState, useEffect, useRef } from 'react';
import { FieldError } from '@/components/field-error';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useFormToast } from '@/components/use-form-toast';
import type { FormAction } from '@/lib/form-state';

export function ReplyForm({
  action,
  canWriteInternal,
}: {
  action: FormAction;
  canWriteInternal: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  useFormToast(state);
  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-3">
      <Label htmlFor="body" className="sr-only">
        Reply
      </Label>
      <Textarea
        id="body"
        name="body"
        rows={4}
        defaultValue={state?.values?.body}
        placeholder="Write a reply…"
        aria-invalid={!!state?.fieldErrors?.body}
        aria-describedby={state?.fieldErrors?.body ? 'body-error' : undefined}
        required
      />
      <FieldError id="body-error" messages={state?.fieldErrors?.body} />
      <div className="flex flex-wrap items-center gap-3">
        {canWriteInternal && (
          <label className="text-muted-foreground flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="internal"
              defaultChecked={state?.values?.internal === 'on'}
              className="size-4 accent-amber-600"
            />
            Internal note (hidden from the requester)
          </label>
        )}
        <Button type="submit" disabled={pending} className="ml-auto">
          {pending ? 'Sending…' : 'Send'}
        </Button>
      </div>
    </form>
  );
}
