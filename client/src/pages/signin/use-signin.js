import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { sendApiRequest } from "../../../services/api";
import { useNavigate } from "react-router-dom";



const useSignin = () => {
  
    const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const formSchema = z.object({
    email: z.string().min(3, {
      message: "Email must be at least 3 characters.",
    })
    .email("Invalid email format")
    .refine((val) => val.endsWith("@trackier.com"), {
      message: "Invalid Email format",
    }),

    password: z.string().min(6, {
      message: "Password must be at least 8 characters.",
    }),
  });

  
  const form = useForm(
      {
        resolver: zodResolver(formSchema),
        defaultValues: {
          email: "",
          password: "",
        },
      });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
        const response = await sendApiRequest("POST", "/auth/signin", data);
         if (!response.success) {
      throw new Error(response.message);
    }

    if (response.success) {
        localStorage.setItem('token', response.token);
        navigate('/');
      }
    
    } catch (error) {
        console.log("SIGNUP__API_RESPONSE ", error);
    }
    console.log("Form Submitted: ", data);
    setLoading(false);
  };

  return {
    loading,
    setLoading,
    onSubmit,
    form,
  };
};

export default useSignin;
