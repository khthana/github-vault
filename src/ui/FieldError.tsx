/** What is wrong with a form field, shown below it. */
export function FieldError({ message }: { message?: string }) {
  return message ? <span className="error" role="alert">{message}</span> : null;
}
