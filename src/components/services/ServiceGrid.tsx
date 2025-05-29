import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import ServiceCard from "./ServiceCard";

interface ServiceGridProps {
  services?: Array<{
    id: string;
    name: string;
    category: string;
    description: string;
    link: string;
    image_url: string;
    rating: number;
    reviews_count: number;
    tags: string[];
    price_policy?: string;
    country?: string;
    created_at: string;
    updated_at: string;
  }>;
  onServiceClick?: (serviceId: string) => void;
}

const ServiceGrid: React.FC<ServiceGridProps> = ({
  services = [],
  onServiceClick = () => {},
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data for demonstration
  const mockServices = [
    {
      id: "1",
      name: "ChatGPT",
      category: "텍스트 생성 / 챗봇",
      description:
        "OpenAI의 대규모 언어 모델. 질문 답변, 글쓰기, 아이디어 발상.",
      link: "https://chat.openai.com/",
      image_url:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/800px-ChatGPT_logo.svg.png",
      rating: 4.8,
      reviews_count: 1250,
      tags: ["챗봇", "글쓰기", "대화", "아이디어", "생산성"],
      price_policy: "부분 유료",
      country: "미국",
      created_at: "2024-11-30T00:00:00Z",
      updated_at: "2025-05-25T10:00:00Z",
    },
    {
      id: "2",
      name: "Midjourney",
      category: "이미지 생성 / 편집",
      description:
        "텍스트 프롬프트로 고품질 이미지를 생성하는 AI. 환상적인 예술 작품에 적합.",
      link: "https://www.midjourney.com/",
      image_url:
        "https://miro.medium.com/v2/resize:fit:1200/1*m_aYyL-P23L9w3xY1Xn4_Q.png",
      rating: 4.7,
      reviews_count: 980,
      tags: ["이미지", "아트", "디자인", "그림", "프롬프트"],
      price_policy: "유료",
      country: "미국",
      created_at: "2024-03-01T00:00:00Z",
      updated_at: "2025-05-20T10:00:00Z",
    },
    {
      id: "3",
      name: "DeepL Translator",
      category: "번역 / 언어 학습",
      description: "문맥을 이해하는 강력한 인공지능 번역 서비스.",
      link: "https://www.deepl.com/translator",
      image_url: "https://www.deepl.com/img/logo/DeepL_Logo_darkblue.svg",
      rating: 4.6,
      reviews_count: 850,
      tags: ["번역", "외국어", "통역", "다국어"],
      price_policy: "부분 유료",
      country: "독일",
      created_at: "2023-08-15T00:00:00Z",
      updated_at: "2025-04-10T10:00:00Z",
    },
    {
      id: "4",
      name: "GitHub Copilot",
      category: "코드 생성 / 개발",
      description: "AI 기반 코드 추천 서비스. 개발 생산성 향상 및 자동 완성.",
      link: "https://github.com/features/copilot",
      image_url:
        "https://github.githubassets.com/images/modules/site/features/copilot-logo-dark.svg",
      rating: 4.5,
      reviews_count: 1100,
      tags: ["코딩", "개발", "생산성", "자동완성", "프로그래밍"],
      price_policy: "유료",
      country: "미국",
      created_at: "2023-06-21T00:00:00Z",
      updated_at: "2025-05-01T10:00:00Z",
    },
    {
      id: "5",
      name: "RunwayML Gen-2",
      category: "영상 / 오디오 생성",
      description: "텍스트나 이미지로 동영상을 생성하는 AI 도구.",
      link: "https://runwayml.com/",
      image_url: "https://www.runwayml.com/images/meta/open_graph.jpg",
      rating: 4.4,
      reviews_count: 720,
      tags: ["영상", "비디오", "편집", "애니메이션", "콘텐츠제작"],
      price_policy: "부분 유료",
      country: "미국",
      created_at: "2024-02-01T00:00:00Z",
      updated_at: "2025-05-22T10:00:00Z",
    },
    {
      id: "6",
      name: "DALL-E 3",
      category: "이미지 생성 / 편집",
      description:
        "OpenAI의 이미지 생성 모델. ChatGPT와 연동되어 활용 가능하며 세밀한 이미지 생성.",
      link: "https://openai.com/dall-e-3",
      image_url:
        "https://assets-global.website-files.com/6257adef93867e50d84d30e2/64e5482390a12002340b15d2_DALL%C2%B7E%203%20logo%20(1).webp",
      rating: 4.7,
      reviews_count: 950,
      tags: ["이미지", "아트", "그림", "로고", "OpenAI"],
      price_policy: "유료 (ChatGPT Plus 구독 시 포함)",
      country: "미국",
      created_at: "2024-09-01T00:00:00Z",
      updated_at: "2025-05-15T10:00:00Z",
    },
    {
      id: "7",
      name: "Notion AI",
      category: "비즈니스 / 생산성",
      description:
        "Notion 워크스페이스에 통합된 AI 비서. 문서 작성, 요약, 아이디어 구상.",
      link: "https://www.notion.so/product/ai",
      image_url: "https://www.notion.so/images/meta/ai.png",
      rating: 4.5,
      reviews_count: 830,
      tags: ["생산성", "글쓰기", "요약", "문서", "협업"],
      price_policy: "부분 유료",
      country: "미국",
      created_at: "2023-10-01T00:00:00Z",
      updated_at: "2025-03-20T10:00:00Z",
    },
    {
      id: "8",
      name: "Gamma",
      category: "콘텐츠 / 마케팅",
      description: "AI로 아름다운 프레젠테이션, 문서, 웹페이지를 빠르게 생성.",
      link: "https://gamma.app/",
      image_url: "https://gamma.app/static/image/gamma-og.png",
      rating: 4.3,
      reviews_count: 650,
      tags: ["프레젠테이션", "문서", "마케팅", "자동생성", "콘텐츠"],
      price_policy: "부분 유료",
      country: "미국",
      created_at: "2023-11-20T00:00:00Z",
      updated_at: "2025-04-05T10:00:00Z",
    },
  ];

  // Use provided services or fallback to mock data
  const displayServices = services.length > 0 ? services : mockServices;

  // Filter services based on search term
  const filteredServices = displayServices.filter(
    (service) =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

  // Group services by recency and category
  const newServices = [...filteredServices]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .slice(0, 8);

  const recentlyUpdatedServices = [...filteredServices]
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    )
    .slice(0, 8);

  // Group by categories
  const categorizedServices = filteredServices.reduce(
    (acc, service) => {
      const category = service.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(service);
      return acc;
    },
    {} as Record<string, typeof displayServices>,
  );

  return (
    <div className="w-full bg-white p-6">
      {/* Search bar */}
      <div className="mb-8 relative">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <Input
            type="text"
            placeholder="AI 서비스, 태그, 설명 검색..."
            className="pl-10 py-6 text-lg rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* New AI Services Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">새로 나온 AI 서비스</h2>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-800">
            전체 보기
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onClick={() => onServiceClick(service.id)}
            />
          ))}
        </div>
      </section>

      {/* Recently Updated Services Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">최신 업데이트 AI 서비스</h2>
          <Button variant="ghost" className="text-blue-600 hover:text-blue-800">
            전체 보기
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recentlyUpdatedServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onClick={() => onServiceClick(service.id)}
            />
          ))}
        </div>
      </section>

      {/* Category-based Sections */}
      {Object.entries(categorizedServices).map(([category, services]) => (
        <section key={category} className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">{category}</h2>
            <Button
              variant="ghost"
              className="text-blue-600 hover:text-blue-800"
            >
              전체 보기
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {services.slice(0, 8).map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onClick={() => onServiceClick(service.id)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ServiceGrid;
