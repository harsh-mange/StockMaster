import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Auth() {
  const [, setLocation] = useLocation();
  const { login, signup } = useAuth();
  const { toast } = useToast();
  
  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Signup state
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupFullName, setSignupFullName] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  // Password reset state
  const [resetEmail, setResetEmail] = useState("");
  const [resetOTP, setResetOTP] = useState("");
  const [resetPassword, setResetPassword] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetStep, setResetStep] = useState<"email" | "otp">("email");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);

    try {
      await login(loginEmail, loginPassword);
      toast({
        title: "Success",
        description: "Logged in successfully",
      });
      setLocation("/");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Invalid credentials",
        variant: "destructive",
      });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupLoading(true);

    try {
      await signup(signupEmail, signupPassword, signupFullName, "WAREHOUSE_STAFF");
      toast({
        title: "Success",
        description: "Account created successfully",
      });
      setLocation("/");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Signup failed",
        variant: "destructive",
      });
    } finally {
      setSignupLoading(false);
    }
  };

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);

    try {
      const response = await apiRequest("POST", "/api/auth/request-otp", {
        email: resetEmail,
      });

      if (!response.ok) {
        throw new Error("Failed to send OTP");
      }

      toast({
        title: "Success",
        description: "OTP sent to your email. Check console for dev OTP.",
      });
      setResetStep("otp");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to send OTP",
        variant: "destructive",
      });
    } finally {
      setResetLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);

    try {
      const response = await apiRequest("POST", "/api/auth/verify-otp", {
        email: resetEmail,
        otp: resetOTP,
        newPassword: resetPassword,
      });

      if (!response.ok) {
        throw new Error("Failed to reset password");
      }

      toast({
        title: "Success",
        description: "Password reset successfully. Please login with your new password.",
      });
      setResetStep("email");
      setResetEmail("");
      setResetOTP("");
      setResetPassword("");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to reset password",
        variant: "destructive",
      });
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-primary/10 px-4">
      <Card className="w-full max-w-md p-8 backdrop-blur-xl border-primary/20">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-4">
            <Package className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold">StockMaster</h1>
          <p className="text-muted-foreground text-sm">Inventory Management System</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="login" data-testid="tab-login">Login</TabsTrigger>
            <TabsTrigger value="signup" data-testid="tab-signup">Sign Up</TabsTrigger>
            <TabsTrigger value="reset" data-testid="tab-reset">Reset</TabsTrigger>
          </TabsList>

          {/* LOGIN TAB */}
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="text"
                  placeholder="admin@warehouse.local"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                  className="rounded-lg"
                  data-testid="input-login-email"
                />
              </div>

              <div>
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                  className="rounded-lg"
                  data-testid="input-login-password"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-lg"
                disabled={loginLoading}
                data-testid="button-login-submit"
              >
                {loginLoading ? "Logging in..." : "Login"}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-muted">
              <p className="text-xs text-muted-foreground mb-2 font-semibold">Demo Credentials:</p>
              <p className="text-sm font-mono">Email: admin@warehouse.local</p>
              <p className="text-sm font-mono">Password: Admin123!</p>
            </div>
          </TabsContent>

          {/* SIGNUP TAB */}
          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <Label htmlFor="signup-fullname">Full Name</Label>
                <Input
                  id="signup-fullname"
                  type="text"
                  placeholder="John Doe"
                  value={signupFullName}
                  onChange={(e) => setSignupFullName(e.target.value)}
                  required
                  className="rounded-lg"
                  data-testid="input-signup-fullname"
                />
              </div>

              <div>
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="text"
                  placeholder="user@warehouse.local"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  className="rounded-lg"
                  data-testid="input-signup-email"
                />
              </div>

              <div>
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                  className="rounded-lg"
                  data-testid="input-signup-password"
                />
              </div>

              <Button
                type="submit"
                className="w-full rounded-lg"
                disabled={signupLoading}
                data-testid="button-signup-submit"
              >
                {signupLoading ? "Creating Account..." : "Sign Up"}
              </Button>
            </form>
          </TabsContent>

          {/* PASSWORD RESET TAB */}
          <TabsContent value="reset">
            {resetStep === "email" ? (
              <form onSubmit={handleRequestOTP} className="space-y-4">
                <div>
                  <Label htmlFor="reset-email">Email</Label>
                  <Input
                    id="reset-email"
                    type="text"
                    placeholder="admin@warehouse.local"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                    className="rounded-lg"
                    data-testid="input-reset-email"
                  />
                </div>

                <p className="text-sm text-muted-foreground">
                  We'll send you a one-time password (OTP) to reset your password.
                </p>

                <Button
                  type="submit"
                  className="w-full rounded-lg"
                  disabled={resetLoading}
                  data-testid="button-request-otp"
                >
                  {resetLoading ? "Sending OTP..." : "Send OTP"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                  <Label htmlFor="reset-otp">OTP Code</Label>
                  <Input
                    id="reset-otp"
                    type="text"
                    placeholder="000000"
                    value={resetOTP}
                    onChange={(e) => setResetOTP(e.target.value)}
                    required
                    className="rounded-lg"
                    data-testid="input-reset-otp"
                  />
                </div>

                <div>
                  <Label htmlFor="reset-new-password">New Password</Label>
                  <Input
                    id="reset-new-password"
                    type="password"
                    placeholder="••••••••"
                    value={resetPassword}
                    onChange={(e) => setResetPassword(e.target.value)}
                    required
                    className="rounded-lg"
                    data-testid="input-reset-password"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-lg"
                  disabled={resetLoading}
                  data-testid="button-reset-password"
                >
                  {resetLoading ? "Resetting..." : "Reset Password"}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full rounded-lg"
                  onClick={() => setResetStep("email")}
                  data-testid="button-back-to-email"
                >
                  Back
                </Button>
              </form>
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
