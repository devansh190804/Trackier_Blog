import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { sendApiRequest } from "../../../services/api";
import { useNavigate } from "react-router-dom";


const useSignup = () => {
  
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formSchema = z.object({
    fullname: z.string().min(2, {
      message: "Username must be at least 2 characters.",
    }),
    email: z.string().min(3, {
      message: "Email must be at least 3 characters.",
    })
    .email("Invalid email format")
    .refine((val) => val.endsWith("@trackier.com"), {
      message: "Invalid Email format",
    }),
    password: z.string().min(8, {
      message: "Password must be at least 8 characters.",
    }),
  });

  const form = useForm(
      {
        resolver: zodResolver(formSchema),
        defaultValues: {
          fullname: "",
          email: "",
          password: "",
        },
      });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
        const response = await sendApiRequest("POST", "/auth/signup", data);
         if (!response.success) {
      throw new Error(response.message);
    }
   
     navigate("/signin");
    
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

export default useSignup;
