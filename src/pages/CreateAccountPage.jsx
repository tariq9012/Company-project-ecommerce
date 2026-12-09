import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import { registerUser } from '../services/authService'
import { validateEmail } from '../utils/validation'

export default function CreateAccountPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Create an account'
  }, [])

  const validate = () => {
    const nextErrors = {}
    const emailError = validateEmail(email)
    if (emailError) nextErrors.email = emailError

    if (!password) {
      nextErrors.password = 'Password is required'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters'
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirm password is required'
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)
    try {
      const result = await registerUser({ email, password })
      if (result.success) {
        navigate('/verify-email', { state: { email: result.user.email } })
      }
    } catch (err) {
      setErrors({ form: err.message || 'Unable to create account.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Welcome to Afriva - Lets create your acount"
      footerText="I already have an account!"
      footerLinkLabel="Log in"
      footerLinkTo="/login"
      initialSlideIndex={1}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-5">
          <FormInput
            id="signup-email"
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

          <FormInput
            id="signup-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
            }}
            placeholder="Enter password"
            autoComplete="new-password"
            error={errors.password}
            required
          />

          <FormInput
            id="signup-confirm-password"
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: '' }))
              }
            }}
            placeholder="Enter password"
            autoComplete="new-password"
            error={errors.confirmPassword}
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
          className="mt-7"
        >
          {isSubmitting ? 'Creating account...' : 'Continue'}
        </Button>
      </form>
    </AuthLayout>
  )
}
