"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    countryCode: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.fullName || form.fullName.length < 3)
      return "Full name must be at least 3 characters.";
    if (!/^[A-Za-z ]+$/.test(form.fullName))
      return "Full name must contain letters only.";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))
      return "Invalid email format.";
    if (!form.password || form.password.length < 6)
      return "Password must be at least 6 characters.";
    if (!/^\d+$/.test(form.phone))
      return "Phone number must contain digits only.";
    if (form.phone.length < 8)
      return "Phone number must be at least 8 digits.";
    if (!form.countryCode.startsWith("+"))
      return "Country code must start with +";
    return "";
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.fullName);
      formData.append("email", form.email);
      formData.append("password", form.password);
      formData.append("password_confirmation", form.password);
      formData.append("mobile", form.phone);
      formData.append("mobile_country_code", form.countryCode.replace("+", ""));
      formData.append("type", "client");
      formData.append("fcm_token", "test");

      const res = await fetch("https://tinytales.trendline.marketing/api/auth/register", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed.");
      } else {
        // التسجيل ناجح، احفظ التوكن لو حبيت أو روح للصفحة التالية
        localStorage.setItem("token", data.data.token);
        router.push("/verify");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-purple-400 to-pink-500">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Register</h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            name="fullName"
            placeholder="Full Name"
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-black text-black caret-black"
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            type="email"
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-black text-black caret-black"
            onChange={handleChange}
          />
          <input
            name="password"
            placeholder="Password"
            type="password"
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-black text-black caret-black"
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone Number"
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-black text-black caret-black"
            onChange={handleChange}
          />
          <input
            name="countryCode"
            placeholder="Country Code"
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-black text-black caret-black"
            onChange={handleChange}
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/login")}
            className="text-purple-600 font-semibold underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
