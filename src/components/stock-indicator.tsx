import type { StockStatus } from "@/lib/catalog";

const dot: Record<StockStatus, string> = {
  in_stock: "bg-success",
  low_stock: "bg-warning",
  out_of_stock: "bg-muted",
};

export function stockLabel(status: StockStatus, quantity: number) {
  if (status === "out_of_stock") return "Sold out";
  if (status === "low_stock") return `Only ${quantity} left`;
  return "In stock";
}

/** Small coloured dot + label, e.g. "● Only 2 left". */
export function StockIndicator({
  status,
  quantity,
  className = "",
}: {
  status: StockStatus;
  quantity: number;
  className?: string;
}) {
  return (
    <p className={`flex items-center gap-2 text-[0.8125rem] ${status === "out_of_stock" ? "text-muted" : ""} ${className}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${dot[status]}`} />
      {stockLabel(status, quantity)}
    </p>
  );
}
