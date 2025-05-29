import React, { useState, useEffect } from "react";
import SlidingBanner from "@/components/layout/SlidingBanner";
import {
  Search,
  Menu,
  X,
  Star,
  ExternalLink,
  Info,
  LogOut,
  LogIn,
  UserCog,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import ServiceGrid from "@/components/services/ServiceGrid";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceDetailModal from "@/components/services/ServiceDetailModal";
import ServiceUpdateInfo from "@/components/services/ServiceUpdateInfo";
import LoginForm from "@/components/auth/LoginForm";
import AdminPanel from "@/components/admin/AdminPanel";
import { initialServices, Service } from "@/data/services";

// WorkflowCard component
const WorkflowCard = ({
  workflow = {
    id: 0,
    name: "Workflow Name",
    description: "Workflow Description",
    output: "Output Type",
    creator: "Creator Name",
    tags: ["tag1", "tag2"],
  },
}) => {
  return (
    <div className="h-full flex flex-col bg-white border rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 pb-2">
        <h3 className="font-bold">{workflow.name}</h3>
        <p className="text-xs text-gray-500">by {workflow.creator}</p>
      </div>
      <div className="p-4 pt-0 flex-grow">
        <p className="text-sm text-gray-700 line-clamp-2">
          {workflow.description}
        </p>
        <div className="mt-2">
          <span className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors border-transparent bg-secondary text-secondary-foreground">
            {workflow.output}
          </span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {workflow.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-4 pt-0">
        <Button variant="outline" className="w-full">
          워크플로우 보기
        </Button>
      </div>
    </div>
  );
};

// QuestCard component
const QuestCard = ({
  quest = {
    id: 0,
    name: "Quest Name",
    description: "Quest Description",
    progress: { current: 0, total: 1 },
    reward: 100,
    badgeId: "badge_id",
    badgeImage: "https://api.dicebear.com/7.x/bottts/svg?seed=quest",
  },
}) => {
  const isCompleted = quest.progress.current >= quest.progress.total;

  return (
    <div className="flex flex-col h-full bg-white border rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 pb-2">
        <div className="flex justify-between items-start">
          <h3 className="font-bold">{quest.name}</h3>
          <div className="flex items-center gap-1 text-yellow-500 font-medium text-sm">
            <Star className="h-4 w-4 fill-yellow-500" />
            {quest.reward} XP
          </div>
        </div>
        <p className="text-sm text-gray-700">{quest.description}</p>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12">
            <img src={quest.badgeImage} alt="Badge" className="h-full w-full" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1">
              <span>진행도</span>
              <span>
                {quest.progress.current}/{quest.progress.total}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary rounded-full h-2"
                style={{
                  width: `${(quest.progress.current / quest.progress.total) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 pt-0 mt-auto">
        <Button className="w-full" disabled={!isCompleted}>
          {isCompleted ? "보상 받기" : "진행 중"}
        </Button>
      </div>
    </div>
  );
};

// BadgeCard component
const BadgeCard = ({
  badge = {
    id: "badge_id",
    name: "Badge Name",
    image: "https://api.dicebear.com/7.x/bottts/svg?seed=badge",
    locked: false,
  },
}) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`h-16 w-16 mb-2 ${badge.locked ? "opacity-30 grayscale" : ""}`}
      >
        <img src={badge.image} alt={badge.name} className="h-full w-full" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium">{badge.name}</p>
        {badge.locked && <p className="text-xs text-gray-500">잠김</p>}
      </div>
    </div>
  );
};

// Main Home component
export default function Home() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [activeTab, setActiveTab] = useState("services");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data for workflows and quests
  const mockWorkflows = [
    {
      id: 1,
      name: "블로그 콘텐츠 제작 워크플로우",
      description: "아이디어 발상부터 SEO 최적화된 블로그 게시물 작성까지",
      output: "블로그 게시물",
      creator: "AI 콘텐츠 전문가",
      tags: ["글쓰기", "마케팅", "콘텐츠"],
    },
    {
      id: 2,
      name: "다국어 마케팅 자료 제작",
      description: "여러 언어로 마케팅 자료를 빠르게 제작하는 워크플로우",
      output: "다국어 마케팅 자료",
      creator: "글로벌 마케팅 전문가",
      tags: ["번역", "마케팅", "국제화"],
    },
  ];

  const mockQuests = [
    {
      id: 1,
      name: "첫 리뷰 작성하기",
      description: "AI 서비스에 첫 리뷰를 작성해 보세요.",
      progress: { current: 0, total: 1 },
      reward: 100,
      badgeId: "first_reviewer",
      badgeImage: "https://api.dicebear.com/7.x/bottts/svg?seed=review",
    },
    {
      id: 2,
      name: "텍스트 AI 탐험가",
      description: "3개의 텍스트 생성 AI 서비스를 탐색해 보세요.",
      progress: { current: 1, total: 3 },
      reward: 150,
      badgeId: "text_explorer",
      badgeImage: "https://api.dicebear.com/7.x/bottts/svg?seed=text",
    },
  ];

  const mockBadges = [
    {
      id: "first_reviewer",
      name: "첫 리뷰어",
      image: "https://api.dicebear.com/7.x/bottts/svg?seed=review",
    },
    {
      id: "text_explorer",
      name: "텍스트 탐험가",
      image: "https://api.dicebear.com/7.x/bottts/svg?seed=text",
    },
    {
      id: "image_creator",
      name: "이미지 창작자",
      image: "https://api.dicebear.com/7.x/bottts/svg?seed=image",
      locked: true,
    },
    {
      id: "workflow_master",
      name: "워크플로우 마스터",
      image: "https://api.dicebear.com/7.x/bottts/svg?seed=workflow",
      locked: true,
    },
  ];

  const handleOpenServiceDetail = (service: Service) => {
    setSelectedService(service);
    setIsDetailModalOpen(true);
  };

  const handleCloseServiceDetail = () => {
    setIsDetailModalOpen(false);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setIsMobileSidebarOpen(false);
  };

  const handleLogin = (isAdminUser: boolean) => {
    setIsLoggedIn(true);
    setIsAdmin(isAdminUser);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
  };

  const handleAddService = (
    newService: Omit<Service, "id" | "rating" | "reviews_count">,
  ) => {
    const newId = (services.length + 1).toString();
    const serviceToAdd: Service = {
      ...newService,
      id: newId,
      rating: 0,
      reviews_count: 0,
    };
    setServices([...services, serviceToAdd]);
  };

  const handleUpdateService = (updatedService: Service) => {
    setServices(
      services.map((service) =>
        service.id === updatedService.id ? updatedService : service,
      ),
    );
  };

  const handleDeleteService = (id: string) => {
    setServices(services.filter((service) => service.id !== id));
  };

  // 최근 업데이트된 서비스 필터링
  const recentlyUpdatedServices = services
    .filter(
      (service) =>
        new Date(service.updated_at) >
        new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    )
    .slice(0, 3);

  // 로그인 다이얼로그
  const renderLoginDialog = () => {
    return (
      <Dialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>로그인</DialogTitle>
          </DialogHeader>
          <LoginForm
            onLogin={(isAdmin) => {
              handleLogin(isAdmin);
              setIsLoginDialogOpen(false);
            }}
            isDialogMode={true}
          />
        </DialogContent>
      </Dialog>
    );
  };

  // 로그인 없이 내용을 볼 수 있도록 수정 - 로그인 화면 제거

  // 관리자 패널 렌더링
  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b z-10 px-4">
          <div className="flex items-center justify-between h-full max-w-screen-2xl mx-auto">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold">AI</span>
              </div>
              <h1 className="text-xl font-bold text-primary">AI Quest Hub</h1>
            </Link>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              로그아웃
            </Button>
          </div>
        </header>
        <main className="pt-16">
          <AdminPanel
            services={services}
            onAddService={handleAddService}
            onUpdateService={handleUpdateService}
            onDeleteService={handleDeleteService}
          />
        </main>
      </div>
    );
  }

  // 일반 사용자 화면 렌더링
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b z-10 px-4">
        <div className="flex items-center justify-between h-full max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            >
              {isMobileSidebarOpen ? <X /> : <Menu />}
            </Button>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold">AI</span>
              </div>
              <h1 className="text-xl font-bold text-primary">AI Quest Hub</h1>
            </Link>
          </div>

          <div className="flex-1 max-w-xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="AI 서비스, 워크플로우, 퀘스트 검색..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAdmin && isLoggedIn && (
              <div className="flex items-center mr-2">
                <UserCog className="h-4 w-4 mr-1 text-primary" />
                <span className="text-sm font-medium text-primary">관리자</span>
              </div>
            )}
            {isLoggedIn ? (
              <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                로그아웃
              </Button>
            ) : (
              <Button
                variant="ghost"
                onClick={() => setIsLoginDialogOpen(true)}
              >
                <LogIn className="h-4 w-4 mr-2" />
                로그인
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <Sidebar
        activeCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed left-0 top-16 bottom-0 w-64 bg-white border-r z-40 transition-transform duration-300 md:hidden ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          activeCategory={selectedCategory}
          onCategorySelect={(category) => {
            handleCategorySelect(category);
            setIsMobileSidebarOpen(false);
          }}
        />
      </div>

      {/* Main Content */}
      <main className="pt-16 md:pl-[280px]">
        <div className="max-w-screen-2xl mx-auto p-4 md:p-6">
          {/* 상단 슬라이딩 배너 */}
          <SlidingBanner />

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="services">AI 서비스</TabsTrigger>
              <TabsTrigger value="workflows">AI 조합</TabsTrigger>
              <TabsTrigger value="quests">퀘스트</TabsTrigger>
            </TabsList>

            <TabsContent value="services" className="mt-0">
              <div className="space-y-8">
                {/* 최근 업데이트된 서비스 섹션 */}
                {recentlyUpdatedServices.length > 0 && (
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold">
                        최신 업데이트 AI 서비스
                      </h2>
                      <Button variant="ghost" size="sm">
                        전체 보기
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {recentlyUpdatedServices.map((service) => (
                        <ServiceUpdateInfo
                          key={service.id}
                          name={service.name}
                          updateDate={service.updated_at}
                          updateInfo={`${service.name}의 최신 기능 및 성능 개선이 적용되었습니다.`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* 필터링된 서비스 그리드 */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">
                      {selectedCategory
                        ? `${selectedCategory} 서비스`
                        : "모든 AI 서비스"}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {services
                      .filter(
                        (service) =>
                          !selectedCategory ||
                          service.category === selectedCategory,
                      )
                      .filter(
                        (service) =>
                          searchTerm === "" ||
                          service.name
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||
                          service.description
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()) ||
                          service.tags.some((tag) =>
                            tag
                              .toLowerCase()
                              .includes(searchTerm.toLowerCase()),
                          ),
                      )
                      .map((service) => (
                        <ServiceCard
                          key={service.id}
                          service={service}
                          onClick={handleOpenServiceDetail}
                        />
                      ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="workflows" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-bold mb-4">AI 조합 워크플로우</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {mockWorkflows.map((workflow) => (
                      <WorkflowCard key={workflow.id} workflow={workflow} />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="quests" className="mt-0">
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-bold mb-4">오늘의 퀘스트</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockQuests.map((quest) => (
                      <QuestCard key={quest.id} quest={quest} />
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold mb-4">뱃지 컬렉션</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 bg-white p-4 rounded-lg border">
                    {mockBadges.map((badge) => (
                      <BadgeCard key={badge.id} badge={badge} />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Service Detail Modal */}
      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          isOpen={isDetailModalOpen}
          onClose={handleCloseServiceDetail}
        />
      )}

      {/* 로그인 다이얼로그 */}
      {renderLoginDialog()}
    </div>
  );
}
