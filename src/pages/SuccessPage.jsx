import { useEffect } from 'react'
import AuthLayout from '../components/auth/AuthLayout'
import SuccessMessage from '../components/auth/SuccessMessage'

export default function SuccessPage() {
  useEffect(() => {
    document.title = 'Afriva — Successfully'
  }, [])

  return (
    <AuthLayout initialSlideIndex={2}>
      <SuccessMessage
        title="Successfully"
        message="Your account has been successfully created and activated. Please check your email for confirmation"
        linkTo="/"
        linkLabel="Go to Homepage"
      />
    </AuthLayout>
  )
}
