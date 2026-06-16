"use client";

import Link from "next/link";
import { useContext, useState } from "react";
import { AuthContext } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const auth = useContext(AuthContext);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      auth?.login({
        name: values.email.split("@")[0],
        email: values.email,
      });
      router.push("/");
    },
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border">
        <h1 className="text-2xl font-bold text-center mb-6">Log In to LearnHub</h1>
        
        <form className="space-y-4" onSubmit={formik.handleSubmit}>
          <div>
            <label className="block text-sm font-bold mb-1">Email</label>
            <input 
              type="email" 
              placeholder="email@example.com" 
              className={`w-full border p-3 rounded outline-none focus:border-blue-600 ${
                formik.touched.email && formik.errors.email ? "border-red-500" : ""
              }`}
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email ? (
              <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
            ) : null}
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                className={`w-full border p-3 rounded outline-none focus:border-blue-600 ${
                  formik.touched.password && formik.errors.password ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("password")}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {formik.touched.password && formik.errors.password ? (
              <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>
            ) : null}
          </div>
          <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 rounded hover:bg-purple-700 transition">
            Log In
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm">
          Don't have an account? <Link href="/signup" className="text-blue-600 font-bold hover:underline">Sign up</Link>
        </div>
        
        <div className="mt-4 text-center">
           <Link href="/" className="text-gray-500 text-xs hover:underline">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
