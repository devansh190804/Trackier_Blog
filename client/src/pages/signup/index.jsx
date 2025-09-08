import React from "react";
import { useNavigate } from "react-router-dom";
import "../../index.css";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import AnimationWrapper from "../../../common/AnimationWrapper";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useSignup from "./use-signup";
import { Toaster } from "react-hot-toast";



const Signup = ({ type }) => {
  const navigate = useNavigate();

  const { loading, setLoading, onSubmit, form } = useSignup();

  const handleSignup = async (data) => {
    await onSubmit(data);         
    navigate("/signin");         
  };

  return (
    
    <AnimationWrapper keyValue={type}>
      <Toaster />
      <div className="flex justify-center items-center w-full h-full min-h-screen">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Sign up to your account</CardTitle>
            <CardDescription>
              Enter your email below to sign up your account
              if (email) {
                
              }
            </CardDescription>
            <CardAction>
              <Button variant="link" onClick={() => navigate("/signin")}>
                Sign In
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <FormField
                  control={form.control}
                  name="fullname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter Fullname" {...field} />
                      </FormControl>
                      <FormDescription>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter Email" {...field} />
                      </FormControl>
                      <FormDescription>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter Password" type={"password"} {...field} />
                      </FormControl>
                      <FormDescription>
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={loading}>
                  Sign Up
                </Button>{" "}
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AnimationWrapper>
  );
};

export default Signup;
