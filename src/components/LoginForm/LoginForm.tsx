import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import css from "./LoginForm.module.css";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import toast from "react-hot-toast";
import type { FirebaseError } from "firebase/app";
import { loginUser } from "../../services/auth";

interface LoginFormProps {
  onClose: () => void;
}

interface LoginFormValues {
  email: string;
  password: string;
}

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function LoginForm({ onClose }: LoginFormProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await loginUser( data.email, data.password);

      toast.success("Login successful!");
      onClose();
    } catch (error) {
      const firebaseError = error as FirebaseError;

     switch (firebaseError.code) {
  case "auth/invalid-email":
    toast.error("Invalid email address.");
    break;

  case "auth/invalid-credential":
    toast.error("Incorrect email or password.");
    break;

  case "auth/user-disabled":
    toast.error("This account has been disabled.");
    break;

  case "auth/network-request-failed":
    toast.error("Network error. Please try again.");
    break;

  default:
    toast.error("Login failed. Please try again.");
}
    }
  };

  return (
    <div className={css.container}>
      <button
        type="button"
        className={css.closeButton}
        onClick={onClose}
        aria-label="Close Login form"
      >
        <IoMdClose className={css.closeIcon} />
      </button>

      <h2 className={css.title}>Login</h2>

      <p className={css.description}>
        Thank you for your interest in our platform! In order to login, we
        need some information. Please provide us with the following information
      </p>

      <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={css.wraper}>
                <div className={css.inputWraper}>
            <input
              type="email"
              placeholder="Email"
              autoComplete="email"
              {...register("email")}
            />
            {errors.email && (
              <p className={css.error}>{errors.email.message}</p>
            )}
          </div>

          <div className={css.inputWraper}>
            <input
              type={isPasswordVisible ? "text" : "password"}
              placeholder="Password"
              autoComplete="current-password"
              {...register("password")}
            />
            <button
              type="button"
              className={css.passwordToggle}
              onClick={() => setIsPasswordVisible((prev) => !prev)}
              aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            >
              {isPasswordVisible ? (
                <AiOutlineEyeInvisible size={20} />
              ) : (
                <AiOutlineEye size={20} />
              )}
            </button>
            {errors.password && (
              <p className={css.error}>{errors.password.message}</p>
            )}
          </div>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className={css.submitButton}
        >
         {isSubmitting ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  );
}
