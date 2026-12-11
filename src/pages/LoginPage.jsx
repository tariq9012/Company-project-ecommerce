import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import { loginUser } from '../services/authService'
import { validateEmail } from '../utils/validation'

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Login'
  }, [])

  const validate = () => {
    const nextErrors = {}
    const emailError = validateEmail(email)
    if (emailError) nextErrors.email = emailError
    if (!password) nextErrors.password = 'Password is required'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatusMessage('')

    if (!validate()) return

    setIsSubmitting(true)
    try {
      const result = await loginUser({ email, password })
      if (result.success) {
        navigate('/', { replace: true })
      }
    } catch (err) {
      setErrors({ form: err.message || 'Unable to sign in.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Login"
      subtitle="Welcome to Afriva - Login to your account"
      footerText="Don't have an account?"
      footerLinkLabel="Sign up"
      footerLinkTo="/signup"
      initialSlideIndex={0}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-5">
          <FormInput
            id="login-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
            }}
            placeholder="Enter email"
            autoComplete="email"
            error={errors.email}
            required
          />

          <div>
            <FormInput
              id="login-password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
              }}
              placeholder="Enter password"
              autoComplete="current-password"
              error={errors.password}
              required
            />

            <div className="mt-2.5 flex justify-end">
              <Link
                to="/forgot-password"
                className="text-[12px] font-medium text-[#52525B] hover:text-[#111111] transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
          </div>
        </div>

        {errors.form && (
          <p className="mt-3 text-[13px] text-[#EF4444]" role="alert">
            {errors.form}
          </p>
        )}

        {statusMessage && (
          <p className="mt-3 text-[13px] font-medium text-[#5E9322]" role="status">
            {statusMessage}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={isSubmitting}
          className="mt-7"
        >
          {isSubmitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>
    </AuthLayout>
  )
}