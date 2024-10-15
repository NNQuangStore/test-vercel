"use client";
import Button from "@/components/Button";
import CheckBox from "@/components/CheckBox";
import Input from "@/components/Input";
import PasswordInput from "@/components/Input/PasswordInput";
import { Carousel, Form, Image } from "antd";
import { useRouter } from "next/navigation";
import { MouseEventHandler, useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { BannerLogin } from "./ui/banner";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | undefined>();
  const [form] = Form.useForm();
  useEffect(() => {
    const username = localStorage.getItem('username');
    form.setFieldValue('username', username || '');
  }, []);

  const onFinish = async (values: {
    username: string;
    password: string;
    remember: boolean;
  }) => {
    setLoading(true);
    setErrorMsg(undefined);
    const payload = {
      type: "ICHECKINS/LOGIN/ON_LOGIN",
      payload: {
        email: values.username,
        password: values.password,
      },
    };

    try {
      const res = await fetch("api/login", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      const resData = await res.json();
      if (!res.ok)
        return setErrorMsg(resData?.message || "Something went wrong.");
      router.push("/");
      if (values.remember) localStorage.setItem('username', values.username);
    } catch (error: any) {
      if (error) {
        switch (error.type) {
          case "CredentialsSignin":
            return "Invalid credentials.";
          default:
            return "Something went wrong.";
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };
  return (
    <div className="min-h-screen flex items-center justify-center">
      {/* Left Side: Carousel */}
      <div className="flex-1 w-1/2">
        <BannerLogin />
      </div>

      {/* Right Side: Form */}
      <div className="flex-1 w-1/2 p-6 px-32">
        <div className="text-start">
          <Image
            alt="avatar"
            src="/images/login-logo.svg"
            width={100}
            height={100}
            preview={false}
          />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Sign In
          </h2>
          <p className="mt-4 mb-10 text-sm text-gray-600">
            Welcome back, please enter your detail
          </p>
        </div>
        <Form
          form={form}
          name="basic"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          className="space-y-6"
        >
          <Form.Item
            name="username"
            rules={[
              {
                required: true,
                message: "Please enter your username or email!",
              },
            ]}
          >
            <Input label="Username or email" placeholder="Please enter" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please enter your password!" }]}
          >
            <PasswordInput label="Password" placeholder="Please enter" />
          </Form.Item>
          {errorMsg && <p className="text-error-1 text-sm py-2">{errorMsg}</p>}
          <div className="flex justify-between">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <CheckBox label="Save login" />
            </Form.Item>
            <div className="flex items-center justify-between">
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>
          </div>

          <Form.Item>
            <Button primary type="submit" fullWidth disabled={loading}>
              Sign In
            </Button>
          </Form.Item>
        </Form>
        <div className="text-center text-sm text-gray-600 mt-8">
          By using the app, you agree to our{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Terms of Service
          </a>{" "}
          & <br />
          <a href="#" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
          .
        </div>
      </div>
    </div>
  );
}
