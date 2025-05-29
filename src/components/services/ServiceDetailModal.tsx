import React, { useState } from "react";
import { useContext } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, ExternalLink, Clock } from "lucide-react";
import { Service } from "@/data/services";
import ServiceUpdateInfo from "./ServiceUpdateInfo";

interface ServiceDetailModalProps {
  service: Service;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState("details");

  // Return early if service is undefined
  if (!service) {
    return null;
  }

  // 업데이트 여부 확인
  const isRecentlyUpdated =
    new Date(service.updated_at) >
    new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);

  // 로그인 상태 확인 (실제로는 전역 상태나 컨텍스트에서 가져와야 함)
  const isLoggedIn = false;
  const handleLoginRequired = () => {
    alert(
      "리뷰를 작성하려면 로그인이 필요합니다. 상단의 로그인 버튼을 클릭해주세요.",
    );
  };

  // Mock related workflows
  const relatedWorkflows = [
    {
      id: 1,
      name: "블로그 콘텐츠 제작 워크플로우",
      description: "아이디어 발상부터 SEO 최적화된 블로그 게시물 작성까지",
      steps: [
        {
          step_name: "주제 발굴",
          usage_tip:
            "ChatGPT에게 특정 키워드에 대한 블로그 주제 아이디어를 요청하세요.",
        },
        {
          step_name: "콘텐츠 작성",
          usage_tip: "선택한 주제에 대한 개요와 초안을 작성하도록 요청하세요.",
        },
        {
          step_name: "이미지 생성",
          usage_tip: "블로그에 어울리는 이미지를 Midjourney로 생성하세요.",
        },
      ],
    },
    {
      id: 2,
      name: "다국어 마케팅 자료 제작",
      description: "여러 언어로 마케팅 자료를 빠르게 제작하는 워크플로우",
      steps: [
        {
          step_name: "원본 콘텐츠 작성",
          usage_tip: "ChatGPT로 마케팅 메시지 초안을 작성하세요.",
        },
        {
          step_name: "다국어 번역",
          usage_tip: "DeepL로 여러 언어로 번역하세요.",
        },
        {
          step_name: "문화적 맥락 검토",
          usage_tip:
            "ChatGPT에게 각 언어별 문화적 적절성을 검토하도록 요청하세요.",
        },
      ],
    },
  ];

  // 날짜 포맷팅
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 overflow-hidden rounded-md">
              <img
                src={service.image_url}
                alt={service.name}
                className="h-full w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://api.dicebear.com/7.x/bottts/svg?seed=" +
                    service.name;
                }}
              />
            </div>
            <div>
              <DialogTitle className="text-xl">{service.name}</DialogTitle>
              <DialogDescription className="text-sm">
                {service.category}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {isRecentlyUpdated && (
          <div className="mb-4">
            <ServiceUpdateInfo
              name={service.name}
              updateDate={service.updated_at}
              updateInfo={
                service.update_info ||
                `${service.name}의 최신 기능 및 성능 개선이 적용되었습니다.`
              }
              showDetails={true}
            />
          </div>
        )}

        <Tabs
          defaultValue="details"
          className="mt-4"
          onValueChange={setActiveTab}
        >
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="details">상세 정보</TabsTrigger>
            <TabsTrigger value="reviews">
              리뷰 ({service.reviews_count})
            </TabsTrigger>
            <TabsTrigger value="workflows">관련 워크플로우</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <div>
              <h3 className="font-medium mb-1">설명</h3>
              <p className="text-sm text-gray-700">{service.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-1">가격 정책</h3>
                <div className="flex flex-col gap-1">
                  <p className="text-sm text-gray-700">
                    {service.price_policy || "정보 없음"}
                  </p>
                  <div className="flex gap-2">
                    {service.cost?.is_free && (
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        무료 사용 가능
                      </Badge>
                    )}
                    {service.cost?.min_price && (
                      <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                        최소 {service.cost.min_price}
                        {service.cost.currency || "원"}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-1">국가</h3>
                <p className="text-sm text-gray-700">
                  {service.country || "정보 없음"}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-1">태그</h3>
              <div className="flex flex-wrap gap-1">
                {service.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Button
                className="w-full"
                onClick={() => window.open(service.link, "_blank")}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                공식 웹사이트 방문하기
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">
                {service.rating.toFixed(1)}
              </div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${star <= Math.round(service.rating) ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}`}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-500">
                ({service.reviews_count} 리뷰)
              </div>
            </div>

            <div className="space-y-4">
              {service.reviews_count > 0 ? (
                <div className="text-center py-8 text-gray-500">
                  아직 리뷰가 없습니다. 첫 리뷰를 작성해보세요!
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  아직 리뷰가 없습니다. 첫 리뷰를 작성해보세요!
                </div>
              )}
            </div>

            <div className="pt-4">
              <Button
                className="w-full"
                onClick={() => {
                  if (!isLoggedIn) {
                    handleLoginRequired();
                  } else {
                    // 리뷰 작성 로직
                  }
                }}
              >
                리뷰 작성하기
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="workflows" className="space-y-4">
            {relatedWorkflows.length > 0 ? (
              <div className="space-y-4">
                {relatedWorkflows.map((workflow) => (
                  <Card key={workflow.id} className="bg-white">
                    <CardHeader>
                      <h3 className="font-bold">{workflow.name}</h3>
                      <p className="text-sm text-gray-500">
                        {workflow.description}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {workflow.steps.map((step, index) => (
                          <div
                            key={index}
                            className="border-l-2 border-primary pl-3"
                          >
                            <div className="font-medium">
                              {index + 1}. {step.step_name}
                            </div>
                            <div className="text-sm text-gray-700">
                              {step.usage_tip}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">
                        워크플로우 상세 보기
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                이 AI 서비스를 사용하는 워크플로우가 아직 없습니다.
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default ServiceDetailModal;
