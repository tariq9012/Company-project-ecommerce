import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import OtpInput from '../components/common/OtpInput'
import { resendVerificationCode, verifyEmailCode } from '../services/authService'

const DEFAULT_VERIFY_EMAIL = 'olivia@proadvisor.com'

export default function EmailVerifyPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = location.state?.email || DEFAULT_VERIFY_EMAIL

  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isResending, setIsResending] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Email verify'
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatusMessage('')

    if (code.length < 4) {
      setError('Please enter the 4-digit verification code.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      const result = await verifyEmailCode({ email, code })
      if (result.verified) {
        navigate('/verification', { state: { email } })
      }
    } catch (err) {
      setError(err.message || 'Verification failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResend = async () => {
    setError('')
    setStatusMessage('')
    setIsResending(true)
    try {
      await resendVerificationCode({ email })
      setStatusMessage(`Verification code resent to ${email}.`)
    } catch (err) {
      setError(err.message || 'Unable to resend code.')
    } finally {
      setIsResending(false)
    }
  }

  return (
    <AuthLayout
      title="Check your mail box"
      subtitle="Verify codes delivered to your inbox."
      initialSlideIndex={0}
    >
      <div className="mb-7 text-[14px] leading-[1.6]">
        <p className="text-[#6B7280]">We sent a verification codes to</p>
        <p className="text-[#1F2937]">{email}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <OtpInput
          length={4}
          value={code}
          onChange={(nextCode) => {
            setCode(nextCode)
            if (error) setError('')
          }}
          error={error}
        />

        {statusMessage && (
          <p
            className="mt-3 text-center text-[13px] font-medium text-[#5E9322]"
            role="status"
          >
            {statusMessage}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
          className="mt-8"
        >
          {isSubmitting ? 'Verifying...' : 'Continue'}
        </Button>
      </form>

      <p className="mt-7 text-center text-[13px] text-[#6B7280]">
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

      <div className="mt-6 flex justify-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#1F2937] hover:text-[#000000] transition-colors"
        >
          <ArrowLeft size={16} strokeWidth={1.75} />
          <span>Back to log in</span>
        </Link>
      </div>
    </AuthLayout>
  )
}
