type ClipboardEnvironment = {
  clipboard?: Pick<Clipboard, "writeText">;
  document: Document;
};

export async function copyText(text: string, environment: ClipboardEnvironment = {
  clipboard: navigator.clipboard,
  document,
}): Promise<void> {
  if (environment.clipboard) {
    try {
      await environment.clipboard.writeText(text);
      return;
    } catch {
      // Alguns navegadores restringem a API; tente o recurso local de cópia.
    }
  }

  const doc = environment.document;
  const previousFocus = doc.activeElement as HTMLElement | null;
  const field = doc.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.tabIndex = -1;
  field.setAttribute("aria-hidden", "true");
  field.style.cssText = "position:fixed;left:-9999px;top:0";
  doc.body.appendChild(field);
  try {
    field.select();
    if (!doc.execCommand("copy")) throw new Error("Não foi possível copiar");
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}
