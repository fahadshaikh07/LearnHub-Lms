"use client";

import Link from "next/link";
import { useContext, useState } from "react";
import { AuthContext } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff } from "lucide-react";

export default function SignupPage() {
  const auth = useContext(AuthContext);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNo: "",
      city: "",
      state: "",
      gender: "",
      dob: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string()
        .min(2, "First name must be at least 2 characters")
        .required("First name is required"),
      lastName: Yup.string()
        .min(2, "Last name must be at least 2 characters")
        .required("Last name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      phoneNo: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
        .required("Phone number is required"),
      city: Yup.string().required("City is required"),
      state: Yup.string().required("State is required"),
      gender: Yup.string().required("Gender is required"),
      dob: Yup.date().required("Date of Birth is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm Password is required"),
    }),
    onSubmit: (values) => {
      auth?.login({
        name: `${values.firstName} ${values.lastName}`,
        email: values.email,
      });
      router.push("/");
    },
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg border">
        <h1 className="text-2xl font-bold text-center mb-6">Create an Account</h1>
        
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div>
              <label className="block text-sm font-bold mb-1">First Name</label>
              <input 
                type="text" 
                placeholder="John" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.firstName && formik.errors.firstName ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("firstName")}
              />
              {formik.touched.firstName && formik.errors.firstName ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.firstName}</p>
              ) : null}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-bold mb-1">Last Name</label>
              <input 
                type="text" 
                placeholder="Doe" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.lastName && formik.errors.lastName ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("lastName")}
              />
              {formik.touched.lastName && formik.errors.lastName ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.lastName}</p>
              ) : null}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold mb-1">Email</label>
              <input 
                type="email" 
                placeholder="email@example.com" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.email && formik.errors.email ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
              ) : null}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-bold mb-1">Phone Number</label>
              <input 
                type="tel" 
                placeholder="10 digit number" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.phoneNo && formik.errors.phoneNo ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("phoneNo")}
              />
              {formik.touched.phoneNo && formik.errors.phoneNo ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.phoneNo}</p>
              ) : null}
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-bold mb-1">City</label>
              <input 
                type="text" 
                placeholder="Your City" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.city && formik.errors.city ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("city")}
              />
              {formik.touched.city && formik.errors.city ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.city}</p>
              ) : null}
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-bold mb-1">State</label>
              <input 
                type="text" 
                placeholder="Your State" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.state && formik.errors.state ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("state")}
              />
              {formik.touched.state && formik.errors.state ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.state}</p>
              ) : null}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-bold mb-1">Gender</label>
              <select 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.gender && formik.errors.gender ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("gender")}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {formik.touched.gender && formik.errors.gender ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.gender}</p>
              ) : null}
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-sm font-bold mb-1">Date of Birth</label>
              <input 
                type="date" 
                className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                  formik.touched.dob && formik.errors.dob ? "border-red-500" : ""
                }`}
                {...formik.getFieldProps("dob")}
              />
              {formik.touched.dob && formik.errors.dob ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.dob}</p>
              ) : null}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold mb-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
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

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-bold mb-1">Confirm Password</label>
              <div className="relative">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className={`w-full border p-2.5 rounded outline-none focus:border-blue-600 ${
                    formik.touched.confirmPassword && formik.errors.confirmPassword ? "border-red-500" : ""
                  }`}
                  {...formik.getFieldProps("confirmPassword")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
                <p className="text-red-500 text-xs mt-1">{formik.errors.confirmPassword}</p>
              ) : null}
            </div>
          </div>

          <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 rounded hover:bg-purple-700 transition mt-4">
            Sign Up
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm">
          Already have an account? <Link href="/login" className="text-blue-600 font-bold hover:underline">Log in</Link>
        </div>
        
        <div className="mt-4 text-center">
           <Link href="/" className="text-gray-500 text-xs hover:underline">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
