import { useEffect, useState } from 'react'
import { ArrowLeft, RectangleEllipsis } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import StepsLayout from '../components/auth/StepsLayout'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import PasswordRequirements from '../components/common/PasswordRequirements'
import RingedIcon, {
  LARGE_INNER_CLASS,
  LARGE_RINGS,
} from '../components/common/RingedIcon'
import StepDots from '../components/common/StepDots'
import { FORGOT_PASSWORD_STEPS } from '../data/forgotPasswordSteps'
import { resetPassword } from '../services/authService'
import {
  PASSWORD_RULES,
  validateConfirmPassword,
  validateNewPassword,
} from '../utils/validation'

export default function SetNewPasswordPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Set new password'
  }, [])

  const requirements = PASSWORD_RULES.map((rule) => ({
    id: rule.id,
    label: rule.label,
    met: rule.test(password),
  }))

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = {}
    const passwordError = validateNewPassword(password)
    const confirmError = validateConfirmPassword(password, confirmPassword)
    if (passwordError) nextErrors.password = passwordError
    if (confirmError) nextErrors.confirmPassword = confirmError

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await resetPassword({ token, password })
      navigate('/forgot-password/success')
    } catch (err) {
      setErrors({ form: err.message || 'Unable to reset password.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <StepsLayout steps={FORGOT_PASSWORD_STEPS} currentStep={2}>
      <div className="py-[18px]">
        <RingedIcon
          rings={LARGE_RINGS}
          innerSize={64}
          innerClassName={LARGE_INNER_CLASS}
        >
          <RectangleEllipsis size={22} strokeWidth={1.6} />
        </RingedIcon>
      </div>

      <div className="relative mt-6 text-center">
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-[#0D0D0D] leading-[1.2]">
          Set new password
        </h1>
        <p className="mx-auto mt-2 max-w-[300px] text-[14.5px] leading-[1.5] text-[#6B7280]">
          Your new password must be different to previously used passwords.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative mt-11">
        <div className="space-y-[26px]">
          <FormInput
            id="new-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              clearError('password')
            }}
            placeholder="Enter password"
            autoComplete="new-password"
            error={errors.password}
            required
          />

          <FormInput
            id="confirm-new-password"
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              clearError('confirmPassword')
            }}
            placeholder="Enter password"
            autoComplete="new-password"
            error={errors.confirmPassword}
            required
          />
        </div>

        <PasswordRequirements requirements={requirements} className="mt-5" />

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
          className="mt-6"
        >
          {isSubmitting ? 'Saving...' : 'Reset password'}
        </Button>
      </form>

      <div className="relative mt-7 flex justify-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#1F2937] hover:text-[#000000] transition-colors"
        >
          <ArrowLeft size={15} strokeWidth={1.85} />
          <span>Back to log in</span>
        </Link>
      </div>

      <StepDots total={4} current={2} className="relative mt-14" />
    </StepsLayout>
  )
}
