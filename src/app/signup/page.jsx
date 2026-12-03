
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SignUpPage = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });

  // Update form values
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // Handle registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Password validation
    const password = form.password;

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain an uppercase letter!");
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain a lowercase letter!");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        image: form.photoURL,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Registration failed!");
        return;
      }

      toast.success("Account created successfully!");

      router.push("/");
      router.refresh();

    } catch (error) {
      toast.error("Something went wrong!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Google Signup
    const handleGoogleSignUp = async () => {
      try {
        const { error } = await authClient.signIn.social({
          provider: "google",
          callbackURL: "/",
        });
  
        if (error) {
          toast.error(error.message || "Google login failed!");
        }
      } catch (error) {
        toast.error("Something went wrong!");
        console.log(error);
      }
    };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F7F8F4] px-5 py-12">

      <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-md md:p-9">

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#193D32]">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join Survive and make a difference together.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <Input
              id="name"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Photo URL */}
          <div className="space-y-2">
            <Label htmlFor="photoURL">Profile Photo URL</Label>

            <Input
              id="photoURL"
              name="photoURL"
              type="url"
              placeholder="https://example.com/photo.jpg"
              value={form.photoURL}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <p className="text-xs text-gray-400">
              Minimum 6 characters, including uppercase and lowercase letters.
            </p>
          </div>

          {/* Register Button */}
          <Button
            type="submit"
            disabled={loading}
            className="h-11 w-full bg-[#176b45] text-white hover:bg-[#125536]"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </Button>

           {/* Google Login Button */}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleSignUp}
                    className="h-12 w-full gap-1 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 hover:shadow-md"
                  >
                    <img
                      src="https://www.google.com/favicon.ico"
                      alt="Google"
                      className="size-5"
                    />
                    Continue with Google
                  </Button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#176b45] hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </main>
  );
};

export default SignUpPage;
