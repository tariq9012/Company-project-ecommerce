import { useEffect, useState } from 'react'
import { ArrowLeft, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import StepsLayout from '../components/auth/StepsLayout'
import Button from '../components/common/Button'
import RingedIcon, {
  LARGE_INNER_CLASS,
  LARGE_RINGS,
} from '../components/common/RingedIcon'
import StepDots from '../components/common/StepDots'
import { FORGOT_PASSWORD_STEPS } from '../data/forgotPasswordSteps'
import { requestPasswordReset } from '../services/authService'

const DEFAULT_EMAIL = 'olivia@smartdelivery.com'

export default function CheckEmailPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = location.state?.email || DEFAULT_EMAIL

  const [isResending, setIsResending] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Afriva — Check your email'
  }, [])

  const handleResend = async () => {
    setError('')
    setStatusMessage('')
    setIsResending(true)
    try {
      await requestPasswordReset({ email })
      setStatusMessage(`Reset link resent to ${email}.`)
    } catch (err) {
      setError(err.message || 'Unable to resend reset link.')
    } finally {
      setIsResending(false)
    }
  }

  return (
    <StepsLayout steps={FORGOT_PASSWORD_STEPS} currentStep={1}>
      <div className="py-[18px]">
        <RingedIcon
          rings={LARGE_RINGS}
          innerSize={64}
          innerClassName={LARGE_INNER_CLASS}
        >
          <Mail size={22} strokeWidth={1.6} />
        </RingedIcon>
      </div>

      <div className="relative mt-6 text-center">
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-[#0D0D0D] leading-[1.2]">
          Check your email
        </h1>
        <p className="mt-2 text-[14.5px] leading-[1.5] text-[#6B7280]">
          We sent a password reset link to
        </p>
        <p className="break-all text-[14.5px] font-medium leading-[1.5] text-[#1F2937]">
          {email}
        </p>
      </div>

      <Button
        type="button"
        variant="primary"
        fullWidth
        onClick={() => navigate('/login')}
        className="relative mt-8"
      >
        Got it
      </Button>

      {statusMessage && (
        <p
          className="relative mt-4 text-center text-[13px] font-medium text-[#5E9322]"
          role="status"
        >
          {statusMessage}
        </p>
      )}
      {error && (
        <p
          className="relative mt-4 text-center text-[13px] text-[#EF4444]"
          role="alert"
        >
          {error}
        </p>
      )}

      <p className="relative mt-7 text-center text-[13px] text-[#6B7280]">
        Didn&apos;t receive the email?{' '}
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending}
          className="font-medium text-[#5A7890] hover:text-[#445F74] transition-colors cursor-pointer disabled:opacity-60"
        >
          {isResending ? 'Sending...' : 'Click to resend'}
        </button>
      </p>

      <div className="relative mt-6 flex justify-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#1F2937] hover:text-[#000000] transition-colors"
        >
          <ArrowLeft size={15} strokeWidth={1.85} />
          <span>Back to log in</span>
        </Link>
      </div>

      <StepDots total={4} current={1} className="relative mt-14" />
    </StepsLayout>
  )
}
