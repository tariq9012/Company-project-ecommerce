import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import defaultAvatar from '../assets/default-avatar.png'
import AuthLayout from '../components/auth/AuthLayout'
import AvatarUpload from '../components/common/AvatarUpload'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import { setupProfile } from '../services/authService'
import { validatePhone, validateUsername } from '../utils/validation'

export default function SetupProfilePage() {
  const navigate = useNavigate()
  const [avatarFile, setAvatarFile] = useState(null)
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Afriva — Setup Profile'
  }, [])

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    const usernameError = validateUsername(username)
    const phoneError = validatePhone(phone)
    if (usernameError) nextErrors.username = usernameError
    if (phoneError) nextErrors.phone = phoneError

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) return

    setIsSubmitting(true)
    try {
      const result = await setupProfile({
        username: username.trim(),
        phone: phone.trim(),
        avatar: avatarFile,
      })
      if (result.success) {
        navigate('/success')
      }
    } catch (err) {
      setErrors({ form: err.message || 'Unable to complete profile.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Setup your profile"
      subtitle="Fill in the details to complete your profile."
      initialSlideIndex={1}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-7 flex flex-col items-center">
          <AvatarUpload
            file={avatarFile}
            defaultSrc={defaultAvatar}
            onChange={setAvatarFile}
            onError={(message) =>
              setErrors((prev) => ({ ...prev, avatar: message }))
            }
          />
          {errors.avatar && (
            <p className="mt-2 text-[12px] text-[#EF4444]" role="alert">
              {errors.avatar}
            </p>
          )}
        </div>

        <div className="space-y-5">
          <FormInput
            id="setup-username"
            label="User name"
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value)
              clearError('username')
            }}
            placeholder="Enter brand name"
            autoComplete="username"
            error={errors.username}
            required
          />

          <FormInput
            id="setup-phone"
            label="Phone number"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              clearError('phone')
            }}
            placeholder="Enter number"
            autoComplete="tel"
            error={errors.phone}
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
          {isSubmitting ? 'Saving...' : 'Complete'}
        </Button>
      </form>
    </AuthLayout>
  )
}