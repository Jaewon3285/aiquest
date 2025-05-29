import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Star,
  Clock,
  User,
  Zap,
  ArrowRight,
  CheckCircle,
  Play,
  BookOpen,
} from "lucide-react";
import { AICombination } from "@/types/announcement";

interface CombinationDetailModalProps {
  combination: AICombination;
  isOpen: boolean;
  onClose: () => void;
}

const CombinationDetailModal: React.FC<CombinationDetailModalProps> = ({
  combination,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState("workflow");
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  if (!combination) {
    return null;
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800 border-green-300";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "advanced":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "초급";
      case "intermediate":
        return "중급";
      case "advanced":
        return "고급";
      default:
        return "미정";
    }
  };

  const toggleStepCompletion = (stepNumber: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((s) => s !== stepNumber)
        : [...prev, stepNumber],
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-white">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={getDifficultyColor(combination.difficulty)}>
                  {getDifficultyText(combination.difficulty)}
                </Badge>
                <Badge variant="outline">{combination.category}</Badge>
              </div>
              <DialogTitle className="text-2xl mb-2">
                {combination.name}
              </DialogTitle>
              <p className="text-gray-600">{combination.description}</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              <span className="font-medium">
                {combination.rating.toFixed(1)}
              </span>
              <span className="text-gray-500">
                ({combination.reviews_count} 리뷰)
              </span>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <Clock className="h-5 w-5 mx-auto mb-1 text-gray-600" />
            <p className="text-sm font-medium">예상 시간</p>
            <p className="text-xs text-gray-600">
              {combination.estimated_time}
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <Zap className="h-5 w-5 mx-auto mb-1 text-gray-600" />
            <p className="text-sm font-medium">AI 서비스</p>
            <p className="text-xs text-gray-600">
              {combination.services.length}개
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <User className="h-5 w-5 mx-auto mb-1 text-gray-600" />
            <p className="text-sm font-medium">제작자</p>
            <p className="text-xs text-gray-600">{combination.creator}</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="workflow">워크플로우</TabsTrigger>
            <TabsTrigger value="services">사용 서비스</TabsTrigger>
            <TabsTrigger value="reviews">리뷰</TabsTrigger>
          </TabsList>

          <TabsContent value="workflow" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">단계별 가이드</h3>
                <div className="text-sm text-gray-600">
                  완료: {completedSteps.length}/
                  {combination.workflow_steps.length}
                </div>
              </div>

              {combination.workflow_steps.map((step, index) => (
                <Card key={step.step_number} className="bg-white">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            completedSteps.includes(step.step_number)
                              ? "bg-green-500 text-white"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {completedSteps.includes(step.step_number) ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            step.step_number
                          )}
                        </div>
                        <div>
                          <CardTitle className="text-base">
                            {step.action}
                          </CardTitle>
                          <Badge variant="outline" className="text-xs mt-1">
                            {step.service_name}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleStepCompletion(step.step_number)}
                      >
                        {completedSteps.includes(step.step_number)
                          ? "완료됨"
                          : "완료 표시"}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 mb-3">
                      {step.description}
                    </p>
                    {step.tips && (
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>💡 팁:</strong> {step.tips}
                        </p>
                      </div>
                    )}
                    {step.input_from && (
                      <div className="mt-2 text-xs text-gray-500">
                        ← 이전 단계 결과 활용
                      </div>
                    )}
                    {step.output_to && (
                      <div className="mt-1 text-xs text-gray-500">
                        → 다음 단계로 전달
                      </div>
                    )}
                  </CardContent>
                  {index < combination.workflow_steps.length - 1 && (
                    <div className="flex justify-center pb-2">
                      <ArrowRight className="h-5 w-5 text-gray-400" />
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="services" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">사용되는 AI 서비스</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {combination.services.map((service, index) => (
                  <Card key={index} className="bg-white">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{service}</h4>
                          <p className="text-sm text-gray-600">
                            {combination.workflow_steps
                              .filter((step) => step.service_name === service)
                              .map((step) => step.action)
                              .join(", ")}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Play className="h-4 w-4 mr-1" />
                          사용하기
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl font-bold">
                  {combination.rating.toFixed(1)}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-5 w-5 ${
                          star <= Math.round(combination.rating)
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">
                    {combination.reviews_count}개의 리뷰
                  </p>
                </div>
              </div>

              <div className="text-center py-8 text-gray-500">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>아직 리뷰가 없습니다.</p>
                <p className="text-sm">
                  이 워크플로우를 사용해보고 첫 리뷰를 남겨보세요!
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex gap-3 mt-6">
          <Button className="flex-1">
            <Play className="h-4 w-4 mr-2" />
            워크플로우 시작하기
          </Button>
          <Button variant="outline">
            <Star className="h-4 w-4 mr-2" />
            즐겨찾기
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CombinationDetailModal;
