import { useEffect } from 'react'
import { CircleCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import StepsLayout from '../components/auth/StepsLayout'
import Button from '../components/common/Button'
import RingedIcon, {
  LARGE_INNER_CLASS,
  LARGE_RINGS,
} from '../components/common/RingedIcon'
import StepDots from '../components/common/StepDots'
import { FORGOT_PASSWORD_STEPS } from '../data/forgotPasswordSteps'

export default function PasswordResetSuccessPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = 'Afriva — Password reset successfully'
  }, [])

  return (
    <StepsLayout steps={FORGOT_PASSWORD_STEPS} currentStep={3}>
      <div className="py-[18px]">
        <RingedIcon
          rings={LARGE_RINGS}
          innerSize={64}
          innerClassName={LARGE_INNER_CLASS}
        >
          <CircleCheck size={22} strokeWidth={1.6} />
        </RingedIcon>
      </div>

      <div className="relative mt-6 text-center">
        <h1 className="text-[30px] font-bold tracking-[-0.02em] text-[#0D0D0D] leading-[1.2]">
          Successfully
        </h1>
        <p className="mx-auto mt-2 max-w-[320px] text-[14.5px] leading-[1.5] text-[#6B7280]">
          Your password has been successfully reset. Click below to log in
          magically.
        </p>
      </div>

      <Button
        type="button"
        variant="primary"
        fullWidth
        onClick={() => navigate('/login')}
        className="relative mt-8"
      >
        Back to log in
      </Button>

      <StepDots total={4} current={3} className="relative mt-14" />
    </StepsLayout>
  )
}
