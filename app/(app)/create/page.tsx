"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AIVoiceInterface } from "@/components/voice/ai-voice-interface";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Mic, Zap, Globe } from "lucide-react";

export default function CreatePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const authStatus = localStorage.getItem("isAuthenticated");
    if (!authStatus) {
      router.push("/login?redirectTo=/create");
      return;
    }
    setIsAuthenticated(true);
    setIsLoading(false);
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="space-y-12 w-full">
      <div className="w-full bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 px-0 md:px-16">
        <AIVoiceInterface />
      </div>
      <div className="mt-0">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto mb-4 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                <Mic className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl font-semibold">
                1. Describe Your Vision
              </CardTitle>
              <CardDescription className="mt-2">
                Tell Spark AI about your website, features, and any requirements
                you have. Use text or voice!
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto mb-4 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl font-semibold">
                2. AI Generates Code
              </CardTitle>
              <CardDescription className="mt-2">
                Spark AI instantly creates a full React + Tailwind CSS website
                based on your description.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto mb-4 bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl font-semibold">
                3. Review & Use
              </CardTitle>
              <CardDescription className="mt-2">
                Review the generated code and preview. Copy, download, or deploy
                your new website!
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}
