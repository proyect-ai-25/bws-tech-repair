export function PrimaryButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={[
        "rounded-xl px-4 py-2 text-sm font-semibold text-white",
        "bg-gradient-to-b from-blue-600 to-blue-700",
        "shadow hover:from-blue-700 hover:to-blue-800 transition",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        props.className ?? "",
      ].join(" ")}
    />
  );
}

export function ActionButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={[
        "rounded-lg px-3 py-2 text-sm font-semibold text-white",
        "bg-blue-600 hover:bg-blue-700 shadow-sm transition",
        props.className ?? "",
      ].join(" ")}
    />
  );
}

export function StatusChip({
  label,
  tone,
}: {
  label: string;
  tone: "warning" | "info" | "success";
}) {
  const map = {
    warning: "bg-amber-100 text-amber-800 border-amber-200",
    info: "bg-blue-100 text-blue-800 border-blue-200",
    success: "bg-emerald-100 text-emerald-800 border-emerald-200",
  }[tone];

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${map}`}>
      {label}
    </span>
  );
}