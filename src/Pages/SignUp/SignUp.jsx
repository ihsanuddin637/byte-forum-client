import React, { useContext } from "react";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import axios from "axios";
import { useForm } from "react-hook-form";

const SignUp = () => {
  const { user, setUser, signUpUser, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleSignUp = async (data) => {
    const { name, email, password, image } = data;

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be 6+ characters, include at least 1 number, 1 uppercase, 1 lowercase & 1 special character."
      );
      return;
    }

    const formData = new FormData();
    formData.append("image", image[0]);

    try {
      const imgUpload = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMGBB_API_KEY
        }`,
        formData
      );

      const imageURL = imgUpload.data?.data?.display_url;
      const userData = { name, email, image: imageURL, password };

      // Create account
      const result = await signUpUser(email, password);
      if (result?.user) {
        await updateUser({ displayName: name, photoURL: imageURL });

        // Save user in database
        const res = await fetch(
          "https://byte-forum-server.vercel.app/user-data",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
          }
        );

        const dbRes = await res.json();
        if (dbRes.insertedId) {
          Swal.fire("Account Created!", "Welcome to Byte Forum!", "success");
        }

        setUser({ ...user, displayName: name, photoURL: imageURL });
        reset();
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="hero min-h-screen bg-gradient-to-br from-blue-50 to-yellow-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-4xl font-bold text-center mb-4">Sign Up</h1>
            <form onSubmit={handleSubmit(handleSignUp)}>
              {/* Name */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}

              {/* Email */}
              <label className="label mt-2">Email</label>
              <input
                type="email"
                className="input input-bordered w-full"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}

              {/* Image */}
              <label className="label mt-2">Photo</label>
              <input
                type="file"
                className="file-input file-input-bordered w-full"
                {...register("image", { required: "Photo is required" })}
              />
              {errors.image && (
                <p className="text-red-500 text-sm">{errors.image.message}</p>
              )}

              {/* Password */}
              <label className="label mt-2">Password</label>
              <input
                type="password"
                className="input input-bordered w-full"
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/,
                    message:
                      "Password must be 6+ characters, include upper, lower, number, and special character.",
                  },
                })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}

              {/* Submit Button */}
              <button className="btn btn-primary w-full mt-4">Sign Up</button>

              {/* Login Link */}
              <p className="text-sm text-center mt-3">
                Already have an account?{" "}
                <Link
                  to="/auth/sign-in"
                  className="text-blue-600 font-semibold"
                >
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default SignUp;
