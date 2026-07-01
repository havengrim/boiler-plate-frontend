import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link } from "react-router-dom"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <div className="w-full sm:justify-center flex flex-col items-center sm:items-start max-w-md">
      {/* <img src={images.logoWhite} alt="Logo" className="w-40 md:w-60 mb-4 block md:hidden" />
      <img src={images.logo} alt="Logo" className="w-40 md:w-50 mb-4 hidden md:block" /> */}
      <div className="font-bold mb-4">
        LOGO HERE
      </div>
      <form className={cn("flex flex-col gap-6 w-full bg-white p-6 sm:p-0 rounded-md", className)} {...props}>
        <FieldGroup>
          <div className="flex flex-col gap-1 items-center text-center sm:text-left sm:items-start">
            {/* white logo on tablet & mobile (<= md), colored logo on desktop */}
            <h1 className="text-2xl md:text-[2.6rem] font-semibold ">Welcome Back!</h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Use your ERM Account to sign in
            </p>
          </div>
          <Field>
            <FieldLabel htmlFor="employeeNumber" className="text-base md:text-md font-normal">Employee Number</FieldLabel>
            <Input id="employeeNumber" name="employeeNumber" type="text" className="border border-gray-200 h-12 w-full rounded-md" placeholder="03-000000" maxLength={8} />
          </Field>
          <Field>
            <div className="flex items-center w-full">
              <FieldLabel htmlFor="password" className="text-base md:text-md font-normal">Password</FieldLabel>
            </div>
            <Input id="password" name="password" type="password" className="border border-gray-200 h-12 w-full rounded-md" placeholder="Enter your password" />
            <a
              href="#"
              className="ml-auto text-sm md:text-md underline-offset-4 hover:underline flex w-full justify-end"
            >
              Forgot your password?
            </a>
          </Field>
          <Field className="w-full">
            <Link to="/dashboard" className="w-full">
              <Button  className="bg-blue-700 text-white rounded-full h-12 w-full text-md">
                Login
              </Button>
            </Link>
          </Field>
          <Field>
            <FieldDescription className="text-center text-sm md:text-md">
              Don&apos;t have an account?{" "}
              <a href="#" className="hover:underline text-blue-700 font-medium">
                Sign up here.
              </a>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
