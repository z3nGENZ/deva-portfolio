/**
 * In the clean design a section is just a section: this wrapper simply renders its children in a
 * plain div. It keeps the pages' structure without any build theatre.
 */
export function BuildSection({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  label?: string;
  id?: string;
}) {
  return (
    <div className={className} id={id}>
      {children}
    </div>
  );
}
