import { Link } from '@tanstack/react-router'

export function BrandMark() {
  return (
    <Link to="/" className="brand-mark" aria-label="5E Creation home">
      <span className="brand-gem">5E</span>
      <span className="brand-wording">
        <strong>Creation</strong>
        <small>Stories beyond the frame</small>
      </span>
    </Link>
  )
}
