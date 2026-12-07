export type CompareTableRow = {
  label: string;
  cells: string[];
};

export function CompareTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: CompareTableRow[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            <th
              scope="col"
              className="sticky left-0 z-10 bg-paper px-4 py-3 font-semibold text-muted sm:px-5"
            >
              <span className="sr-only">Attribute</span>
            </th>
            {columns.map((col) => (
              <th
                key={col}
                scope="col"
                className="px-4 py-3 font-semibold text-ink sm:px-5"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const zebra = i % 2 === 1;
            return (
              <tr
                key={row.label}
                className={`border-b border-line last:border-b-0 ${zebra ? "bg-surface" : ""}`}
              >
                <th
                  scope="row"
                  className={`sticky left-0 z-10 px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted sm:px-5 ${
                    zebra ? "bg-surface" : "bg-paper"
                  }`}
                >
                  {row.label}
                </th>
                {row.cells.map((cell, ci) => (
                  <td
                    key={`${row.label}-${ci}`}
                    className={`px-4 py-4 text-ink sm:px-5 ${zebra ? "bg-surface" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
