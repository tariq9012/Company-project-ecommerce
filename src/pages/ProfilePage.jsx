import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Pencil } from 'lucide-react'
import AlertToast from '../components/common/AlertToast'
import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import BoxedField from '../components/profile/BoxedField'
import DeleteAccountModal from '../components/profile/DeleteAccountModal'
import { initialProfile, maskEmail } from '../data/profileData'

export default function ProfilePage() {
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const [profile, setProfile] = useState(initialProfile)
  const [errors, setErrors] = useState({})
  const [oldPassword, setOldPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [toast, setToast] = useState('')
  const closeToast = useCallback(() => setToast(''), [])
  const closeDelete = useCallback(() => setDeleteOpen(false), [])

  // Free the preview URL when the photo changes or the page closes.
  useEffect(() => {
    const url = profile.avatar
    return () => {
      if (url?.startsWith('blob:')) URL.revokeObjectURL(url)
    }
  }, [profile.avatar])

  const onField = (e) => {
    const { name, value } = e.target
    setProfile((p) => ({ ...p, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onPhoto = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setToast('Please choose an image file')
    setProfile((p) => ({ ...p, avatar: URL.createObjectURL(file) }))
    e.target.value = ''
  }

  const saveChanges = () => {
    const found = {}
    if (!profile.name.trim()) found.name = 'Full name is required.'
    if (!/^[+\d][\d\s-]{6,}$/.test(profile.phone.trim())) found.phone = 'Please enter a valid phone number.'
    setErrors(found)
    if (Object.keys(found).length) return
    // TODO: send profile to the backend.
    setToast('Profile updated successfully')
  }

  const sendCode = (e) => {
    e.preventDefault()
    if (!oldPassword.trim()) return setPasswordError('Please enter your old password.')
    setPasswordError('')
    setOldPassword('')
    // TODO: call the backend to email the reset link.
    setToast(`Email link sent to ${maskEmail(profile.email)}`)
  }

  const deleteAccount = () => {
    // TODO: call the backend with the password to delete the account.
    setDeleteOpen(false)
    try {
      localStorage.removeItem('afriva-cart')
      localStorage.removeItem('afriva-wishlist')
    } catch {
      /* ignore */
    }
    navigate('/login')
  }

  return (
    <ProfileLayout>
      {/* Profile Settings */}
      <ProfileCard className="sm:pt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Profile Settings</h2>
            <p className="mt-1 truncate text-[15px] text-[#585C73] sm:text-[18px]">{profile.email}</p>
          </div>
          <button
            type="button"
            onClick={saveChanges}
            className="h-[44px] shrink-0 cursor-pointer rounded-full bg-[#8CC63E] px-8 text-[13px] font-semibold text-white transition hover:brightness-95 sm:w-[175px] sm:px-0"
          >
            Save Changes
          </button>
        </div>

        <hr className="my-5 border-[#ECEDF1]" />

        <div className="flex flex-col gap-4 pb-2 sm:flex-row sm:items-start sm:gap-6 sm:pl-3">
          <div className="relative h-[94px] w-[94px] shrink-0">
            <img src={profile.avatar} alt="Profile" className="h-full w-full rounded-[6px] object-cover" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Change profile photo"
              className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-[4px] bg-white text-[#868AA0] shadow-[0_1px_4px_rgba(0,0,0,0.15)] transition hover:text-black"
            >
              <Pencil size={11} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={onPhoto} className="hidden" />
          </div>

          <div className="w-full max-w-[405px] space-y-3">
            <BoxedField
              id="name"
              label="Your Full Name"
              value={profile.name}
              onChange={onField}
              autoComplete="name"
              placeholder="Title"
              error={errors.name}
            />
            <BoxedField
              id="phone"
              label="Phone Number"
              type="tel"
              inputMode="tel"
              value={profile.phone}
              onChange={onField}
              autoComplete="tel"
              placeholder="Title"
              error={errors.phone}
            />
          </div>
        </div>
      </ProfileCard>

      {/* Update Password */}
      <ProfileCard>
        <h2 className="text-[18px] font-medium text-[#14151F] sm:text-[20px]">Update Password</h2>
        <p className="mt-4 text-[14px] font-medium text-[#868AA0] sm:text-[16px]">
          Please Enter Your Old Password. You’ll receive an email link on {maskEmail(profile.email)}
        </p>
        <form onSubmit={sendCode} className="mt-4 max-w-[416px]">
          <label
            className={`flex h-[48px] items-center gap-3 rounded-[4px] border bg-white px-4 transition focus-within:border-[#8CC63E] ${
              passwordError ? 'border-[#E5252A]' : 'border-[#E3E5EA]'
            }`}
          >
            <span className="sr-only">Old password</span>
            <input
              type="password"
              autoComplete="current-password"
              value={oldPassword}
              onChange={(e) => {
                setOldPassword(e.target.value)
                setPasswordError('')
              }}
              placeholder="Old password"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-[#14151F] outline-none placeholder:text-[#868AA0]"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer text-[14px] font-medium text-[#3C4A7A] underline underline-offset-2 transition hover:text-black"
            >
              Send Code
            </button>
          </label>
          {passwordError && <p className="mt-1 text-[12px] text-[#E5252A]">{passwordError}</p>}
        </form>
      </ProfileCard>

      {/* Delete Account */}
      <ProfileCard>
        <h2 className="text-[18px] font-medium text-[#14151F] sm:text-[20px]">Delete Account</h2>
        <div className="mt-4 flex flex-col gap-4 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-[#868AA0] sm:text-[16px]">It’ll permanently delete your account from Afriva.</p>
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="h-[48px] shrink-0 cursor-pointer rounded-[4px] border border-[#E5252A] bg-white text-[16px] text-[#E5252A] transition hover:bg-[#E5252A] hover:text-white sm:w-[175px]"
          >
            Delete
          </button>
        </div>
      </ProfileCard>

      <DeleteAccountModal isOpen={deleteOpen} onClose={closeDelete} onConfirm={deleteAccount} />
      <AlertToast open={!!toast} message={toast} onClose={closeToast} />
    </ProfileLayout>
  )
}
