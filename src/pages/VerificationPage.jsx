import { useEffect, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import AvailableCountriesModal from '../components/auth/AvailableCountriesModal'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import FormSelect from '../components/common/FormSelect'
import { ACCOUNT_TYPES, AVAILABLE_COUNTRIES } from '../data/verificationData'
import { verifyIdentity } from '../services/authService'

const ACCOUNT_TYPE_OPTIONS = ACCOUNT_TYPES
const COUNTRY_OPTIONS = AVAILABLE_COUNTRIES.map((country) => ({
  value: country.code,
  label: country.name,
}))

export default function VerificationPage() {
  const navigate = useNavigate()
  const [accountType, setAccountType] = useState('')
  const [country, setCountry] = useState('')
  const [countryId, setCountryId] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCountriesOpen, setIsCountriesOpen] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Verification'
  }, [])

  const validate = () => {
    const nextErrors = {}
    if (!accountType) nextErrors.accountType = 'Please select an account type'
    if (!country) nextErrors.country = 'Please select your country'
    if (!countryId.trim()) nextErrors.countryId = 'Country ID is required'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)
    try {
      const result = await verifyIdentity({ accountType, country, countryId })
      if (result.verified) {
        navigate('/setup-profile')
      }
    } catch (err) {
      setErrors({ form: err.message || 'Verification failed.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <AuthLayout
        title="Verification"
        subtitle="Select your country and verify your identity to continue."
        initialSlideIndex={1}
      >
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-5">
            <FormSelect
              id="verification-account-type"
              label="Account Type"
              value={accountType}
              onChange={(e) => {
                setAccountType(e.target.value)
                if (errors.accountType) {
                  setErrors((prev) => ({ ...prev, accountType: '' }))
                }
              }}
              options={ACCOUNT_TYPE_OPTIONS}
              placeholder="Select Account Type"
              error={errors.accountType}
              required
            />

            <FormSelect
              id="verification-country"
              label="Your Country"
              labelAction={
                <button
                  type="button"
                  onClick={() => setIsCountriesOpen(true)}
                  className="inline-flex items-center gap-0.5 text-[12px] font-medium text-[#8CC63E] hover:text-[#78AE30] transition-colors cursor-pointer"
                >
                  <span>View list of available countries</span>
                  <ChevronRight size={13} strokeWidth={2.1} />
                </button>
              }
              value={country}
              onChange={(e) => {
                setCountry(e.target.value)
                if (errors.country) {
                  setErrors((prev) => ({ ...prev, country: '' }))
                }
              }}
              options={COUNTRY_OPTIONS}
              placeholder="Select Country"
              error={errors.country}
              required
            />

            <FormInput
              id="verification-country-id"
              label="Country ID"
              type="text"
              value={countryId}
              onChange={(e) => {
                setCountryId(e.target.value)
                if (errors.countryId) {
                  setErrors((prev) => ({ ...prev, countryId: '' }))
                }
              }}
              placeholder="Enter Country ID"
              error={errors.countryId}
              required
            />
          </div>

          {errors.form && (
            <p className="mt-3 text-[13px] text-[#EF4444]" role="alert">
              {errors.form}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            disabled={isSubmitting}
            className="mt-8"
          >
            {isSubmitting ? 'Verifying...' : 'Verify'}
          </Button>
        </form>
      </AuthLayout>

      <AvailableCountriesModal
        isOpen={isCountriesOpen}
        onClose={() => setIsCountriesOpen(false)}
        selectedCountryCode={country}
        onSelectCountry={(selectedCode) => {
          setCountry(selectedCode)
          if (errors.country) {
            setErrors((prev) => ({ ...prev, country: '' }))
          }
        }}
      />
    </>
  )
}