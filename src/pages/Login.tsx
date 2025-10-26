import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Stethoscope, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useLocalStorage } from "@/lib/hooks/useLocalStorage";
import type { Role, UserSession } from "@/types";

const Login = () => {
  const navigate = useNavigate();
  const [existingRole] = useLocalStorage<Role | null>("clinix.role", null);
  const [existingEmail] = useLocalStorage<string | null>("clinix.email", null);
  
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role | "">("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    if (!email) {
      setEmailError("Email is required");
      return false;
    }
    if (!isValidEmail(email)) {
      setEmailError("Please enter a valid email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !role) return;

    localStorage.setItem("clinix.email", JSON.stringify(email));
    localStorage.setItem("clinix.role", JSON.stringify(role));
    if (rememberMe) {
      localStorage.setItem("clinix.rememberMe", JSON.stringify(true));
    }
    
    navigate("/dashboard");
  };

  const handleGuestContinue = () => {
    if (!role) return;
    
    localStorage.setItem("clinix.role", JSON.stringify(role));
    navigate("/dashboard");
  };

  const handleReturnToDashboard = () => {
    navigate("/dashboard");
  };

  const isFormValid = email && isValidEmail(email) && role;

  return (
    <>
      <Helmet>
        <title>Sign In - Clinix Agent Hub</title>
        <meta
          name="description"
          content="Sign in to Clinix Agent Hub and access your AI-powered healthcare workflow tools."
        />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center px-4 bg-hero-gradient">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          {existingRole && existingEmail ? (
            <Card className="shadow-card">
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Welcome back</CardTitle>
                <CardDescription>
                  You're signed in as a <strong>{existingRole}</strong>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={handleReturnToDashboard} 
                  className="w-full gap-2"
                  size="lg"
                >
                  Continue to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    localStorage.removeItem("clinix.role");
                    localStorage.removeItem("clinix.email");
                    window.location.reload();
                  }}
                  className="w-full mt-4"
                >
                  Sign out
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-card">
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl">Sign in</CardTitle>
                <CardDescription>
                  Select your role to continue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError("");
                      }}
                      className={emailError ? "border-destructive" : ""}
                    />
                    {emailError && (
                      <p className="text-sm text-destructive">{emailError}</p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label>Role</Label>
                    <RadioGroup value={role} onValueChange={(value) => setRole(value as Role)}>
                      <div className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="MOA" id="moa" className="mt-0.5" />
                        <div className="flex-1">
                          <Label htmlFor="moa" className="font-medium cursor-pointer">
                            Medical Office Assistant
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Manage scheduling, patient intake, and documentation
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="Physician" id="physician" className="mt-0.5" />
                        <div className="flex-1">
                          <Label htmlFor="physician" className="font-medium cursor-pointer">
                            Physician
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            Access clinical tools, charting, and patient care features
                          </p>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    />
                    <Label
                      htmlFor="remember"
                      className="text-sm font-normal cursor-pointer"
                    >
                      Remember me
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full gap-2"
                    size="lg"
                    disabled={!isFormValid}
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">or</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={handleGuestContinue}
                    disabled={!role}
                  >
                    Continue as guest
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <a href="/settings" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Need to switch role? Visit Settings
                  </a>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default Login;
