import { useEffect, useState } from 'react'
import { ArrowLeft, KeyRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import StepsLayout from '../components/auth/StepsLayout'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import RingedIcon, {
  LARGE_INNER_CLASS,
  LARGE_RINGS,
} from '../components/common/RingedIcon'
import StepDots from '../components/common/StepDots'
import { FORGOT_PASSWORD_STEPS } from '../data/forgotPasswordSteps'
import { requestPasswordReset } from '../services/authService'
import { validateEmail } from '../utils/validation'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Forgot password'
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailError = validateEmail(email)
    if (emailError) {
      setError(emailError)
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      const trimmedEmail = email.trim()
      await requestPasswordReset({ email: trimmedEmail })
      navigate('/forgot-password/check-email', {
        state: { email: trimmedEmail },
      })
    } catch (err) {
      setError(err.message || 'Unable to send reset instructions.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <StepsLayout steps={FORGOT_PASSWORD_STEPS} currentStep={0}>
      <div className="py-[18px]">
        <RingedIcon
          rings={LARGE_RINGS}
          innerSize={64}
          innerClassName={LARGE_INNER_CLASS}
        >
          <KeyRound size={22} strokeWidth={1.6} />
        </RingedIcon>
      </div>

      <div className="relative mt-6 text-center">
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-[#0D0D0D] leading-[1.2]">
          Forgot password?
        </h1>
        <p className="mt-2 text-[14.5px] text-[#6B7280]">
          No worries, we&apos;ll send you reset instructions.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative mt-9">
        <FormInput
          id="forgot-email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (error) setError('')
          }}
          placeholder="Enter email"
          autoComplete="email"
          error={error}
          required
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
          className="mt-5"
        >
          {isSubmitting ? 'Sending...' : 'Reset password'}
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

      <StepDots total={4} current={0} className="relative mt-14" />
    </StepsLayout>
  )
}