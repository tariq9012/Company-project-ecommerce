import afrivaLogo from '../../assets/afriva-logo.png'

/**
 * Reusable Afriva brand logo.
 */
export default function BrandLogo({ className = 'h-[54px] w-auto' }) {
  return (
    <img
      src={afrivaLogo}
      alt="Afriva"
      className={`select-none object-contain ${className}`}
    />
  )
}
