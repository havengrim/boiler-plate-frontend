import { images } from "@/assets/images"
import { LoginForm } from "@/components/login-form"
import LoginCard from "@/components/login-card"

export default function LoginPage() {
  return (
    <div className="relative min-h-screen">
      {/* Full-page background image */}
      <img
        src={images.bg}
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-blue-800/70 mix-blend-multiply" />

      <div className="relative grid min-h-screen lg:grid-cols-2">
        <LoginCard>
          <LoginForm />
        </LoginCard>

        {/* Right: decorative column (background already applied globally) */}
        <div className="hidden lg:block" aria-hidden />
      </div>
    </div>
  )
}
