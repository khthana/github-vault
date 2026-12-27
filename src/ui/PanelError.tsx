/** Why something in a panel was refused, shown above its list, which may be longer than the window. */
export function PanelError({ message }: { message?: string }) {
  if (message === undefined) return null;
  return (
    <p className="error" role="alert" ref={bringIntoView}>
      {message}
    </p>
  );
}

function bringIntoView(message: HTMLElement | null) {
  message?.scrollIntoView({ block: "nearest" });
}
