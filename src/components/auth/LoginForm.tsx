import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, User, UserCog } from "lucide-react";

interface LoginFormProps {
  onLogin: (isAdmin: boolean) => void;
  isDialogMode?: boolean;
}

const LoginForm: React.FC<LoginFormProps> = ({
  onLogin,
  isDialogMode = false,
}) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loginType, setLoginType] = useState("user");

  // 관리자 계정 정보 (실제로는 환경 변수나 서버에서 관리해야 함)
  const adminCredentials = {
    username: "admin",
    password: "1234",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (loginType === "admin") {
      // 관리자 로그인 확인
      if (
        username === adminCredentials.username &&
        password === adminCredentials.password
      ) {
        onLogin(true);
        return;
      } else {
        setError("관리자 계정 정보가 올바르지 않습니다.");
        return;
      }
    } else {
      // 일반 사용자 로그인 (간단한 검증)
      if (username.trim() && password.trim()) {
        onLogin(false);
        return;
      }
    }

    setError("아이디와 비밀번호를 입력해주세요.");
  };

  const cardClassName = isDialogMode
    ? "w-full bg-white"
    : "w-full max-w-md mx-auto bg-white";

  return (
    <Card className={cardClassName}>
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-primary rounded-full mx-auto flex items-center justify-center mb-4">
          <span className="text-primary-foreground text-2xl font-bold">AI</span>
        </div>
        <CardTitle className="text-2xl font-bold">AI Quest Hub</CardTitle>
        <p className="text-gray-500 mt-2">로그인하여 AI 서비스를 탐색하세요</p>
      </CardHeader>
      <CardContent>
        <Tabs value={loginType} onValueChange={setLoginType} className="mb-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="user" className="flex items-center gap-2">
              <User size={16} />
              사용자 로그인
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <UserCog size={16} />
              관리자 로그인
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <div className="relative">
              <User
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                type="text"
                placeholder={loginType === "admin" ? "관리자 아이디" : "아이디"}
                className="pl-10"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                type="password"
                placeholder="비밀번호"
                className="pl-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
        </form>
      </CardContent>
      <CardFooter className="flex flex-col">
        <Button className="w-full" onClick={handleSubmit}>
          로그인
        </Button>
        {loginType === "user" && (
          <div className="mt-4 text-center text-sm text-gray-500">
            <span>테스트용 계정: 아무 아이디/비밀번호 입력</span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default LoginForm;
