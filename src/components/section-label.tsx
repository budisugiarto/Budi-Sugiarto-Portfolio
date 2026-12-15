export function SectionLabel({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return (
    <p className="section-label">
      {number ? `${number} / ` : ''}
      {children}
    </p>
  );
}