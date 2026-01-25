import { useLogin } from "@/hooks/useLogin";
import type { LoginPayload } from "@/types/auth.types";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaApple, FaGoogle } from "react-icons/fa";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";

export default function Login() {
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const { mutateAsync, isError, isPending, isSuccess } = useLogin();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginPayload>();

  const onSubmit: SubmitHandler<LoginPayload> = async (data) => {
    console.log("form data", data);

  const result= await mutateAsync(
      {
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: () => {
          reset();

          navigate("/dashboard");
        },
      },
    );

    // Reset only on success
    // if (isSuccess) {
    //   reset();
    //   navigate("/home");
    // }
    toast(result.data.message)
  };

  const ImageUrl = "/images/leaf.jpg";

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="min-h-screen w-full flex items-center justify-center p-4">
        <div className="w-full max-w-4xl bg-white rounded-2xl flex overflow-hidden shadow-2xl">
          {/* LEFT FORM */}
          <div className="w-full lg:w-1/2 px-10 py-14">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl text-left font-medium mb-2">
                  Welcome back!
                </h2>
                <p className="text-gray-600 text-sm">
                  Enter your Credentials to access your account
                </p>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 text-left"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Please Enter Your Email",
                  })}
                  className="w-full border rounded-md px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-green-600 outline-none"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 text-left"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "Please Enter your password",
                  })}
                  className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-green-600 outline-none font-medium"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2 text-xs text-gray-600 accent-green-700">
                <input
                id="check"
                  type="checkbox"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                />
                <label htmlFor="check" className="font-medium text-sm">
                  Remember for 30 days
                </label>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-500 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Error/Success Messages */}
              {isError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-red-700 text-sm text-center">
                    Login failed. Please check your credentials.
                  </p>
                </div>
              )}
              {isSuccess && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-green-700 text-sm text-center">
                    Login successful! Redirecting...
                  </p>
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={isPending || !agreeToTerms}
                className="w-full bg-green-700 text-white text-sm py-2.5 rounded-md hover:bg-green-800 transition-all disabled:bg-green-400 disabled:cursor-not-allowed shadow-md"
              >
                {isPending ? "Logging in..." : "Login"}
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <div className="flex-1 border-t" />
                Or
                <div className="flex-1 border-t" />
              </div>

              {/* Social Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={(e) => e.preventDefault()}
                  className="flex-1 border rounded-md py-2.5 flex items-center justify-center gap-2 text-sm hover:bg-gray-50 transition-colors"
                  disabled={isPending}
                >
                  <FaGoogle />
                  Google
                </button>

                <button
                  type="button"
                  onClick={(e) => e.preventDefault()}
                  className="flex-1 border rounded-md py-2.5 flex items-center justify-center gap-2 text-sm hover:bg-gray-50 transition-colors"
                  disabled={isPending}
                >
                  <FaApple />
                  Apple
                </button>
              </div>

              {/* Sign Up Link */}
              <p className="text-center mt-8 font-medium text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="ml-1 text-blue-600 cursor-pointer hover:text-blue-500 font-medium"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>

          {/* RIGHT IMAGE - IDENTICAL TO REGISTER */}
          <div className="hidden lg:block w-1/2 p-4">
            <img
              src={ImageUrl}
              alt="Welcome"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
