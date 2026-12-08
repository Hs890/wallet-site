/** Field name, with a * when the field must be filled. */
export default function LabelText({ label, required }: { label: string; required?: boolean }) {
  return (
    <span>
      {label}
      {required && <span className="text-primary" aria-hidden="true"> *</span>}
    </span>
  )
}
