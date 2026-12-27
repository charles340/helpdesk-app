/** The first validation message for a field, if it has any. */
export function FieldError({
  id,
  messages,
}: {
  id: string;
  messages?: string[];
}) {
  if (!messages?.length) return null;
  return (
    <p id={id} className="text-destructive text-sm">
      {messages[0]}
    </p>
  );
}
