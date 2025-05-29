import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Image,
  Video,
  Languages,
  Code,
  BarChart3,
  Layers,
  FileText,
  Briefcase,
  GraduationCap,
  Factory,
  Mic,
  Shield,
  School,
  Heart,
  Box,
  MoreHorizontal,
  TrendingUp,
  Palette,
  Users,
  DollarSign,
  UserCheck,
  Calculator,
  Store,
  Database,
  Scale,
  Folder,
  Zap,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CategoryProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const CategoryItem = ({
  icon,
  label,
  active = false,
  onClick = () => {},
}: CategoryProps) => {
  return (
    <div
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${active ? "bg-primary text-primary-foreground" : "hover:bg-accent hover:text-accent-foreground"}`}
      onClick={onClick}
    >
      <div className="flex-shrink-0">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

interface SidebarProps {
  activeCategory?: string;
  onCategorySelect?: (category: string) => void;
}

const Sidebar = ({
  activeCategory = "",
  onCategorySelect = () => {},
}: SidebarProps) => {
  const [categoryType, setCategoryType] = useState("function");

  // 기능별 카테고리
  const functionCategories = [
    {
      id: "텍스트 생성 / 챗봇",
      label: "💬 텍스트 생성 / 챗봇",
      icon: <FileText size={20} />,
    },
    {
      id: "이미지 생성 / 편집",
      label: "🎨 이미지 생성 / 편집",
      icon: <Image size={20} />,
    },
    {
      id: "영상 / 오디오 생성",
      label: "🎬 영상 / 오디오 생성",
      icon: <Video size={20} />,
    },
    {
      id: "번역 / 언어 학습",
      label: "🌐 번역 / 언어 학습",
      icon: <Languages size={20} />,
    },
    {
      id: "코드 생성 / 개발",
      label: "💻 코드 생성 / 개발",
      icon: <Code size={20} />,
    },
    {
      id: "데이터 분석 / 시각화",
      label: "📊 데이터 분석 / 시각화",
      icon: <BarChart3 size={20} />,
    },
    {
      id: "음성 인식 / 합성",
      label: "🎤 음성 인식 / 합성",
      icon: <Mic size={20} />,
    },
    {
      id: "3D / 디자인 AI",
      label: "🎯 3D / 디자인 AI",
      icon: <Box size={20} />,
    },
    {
      id: "생체 / 헬스케어 AI",
      label: "❤️ 생체 / 헬스케어 AI",
      icon: <Heart size={20} />,
    },
    {
      id: "법률 / 보안 AI",
      label: "⚖️ 법률 / 보안 AI",
      icon: <Shield size={20} />,
    },
    {
      id: "연구 / 교육용 AI",
      label: "🎓 연구 / 교육용 AI",
      icon: <GraduationCap size={20} />,
    },
    {
      id: "기타 전문 분야 AI",
      label: "⚡ 기타 전문 분야 AI",
      icon: <MoreHorizontal size={20} />,
    },
  ];

  // 직무별 카테고리
  const jobCategories = [
    {
      id: "마케터용 AI",
      label: "📈 마케터용 AI",
      icon: <TrendingUp size={20} />,
    },
    {
      id: "디자이너용 AI",
      label: "🎨 디자이너용 AI",
      icon: <Palette size={20} />,
    },
    {
      id: "개발자용 AI",
      label: "💻 개발자용 AI",
      icon: <Code size={20} />,
    },
    {
      id: "영업/고객 서비스용 AI",
      label: "👥 영업/고객 서비스용 AI",
      icon: <Users size={20} />,
    },
    {
      id: "HR/인사 관리용 AI",
      label: "👤 HR/인사 관리용 AI",
      icon: <UserCheck size={20} />,
    },
    {
      id: "재무/회계용 AI",
      label: "💰 재무/회계용 AI",
      icon: <Calculator size={20} />,
    },
    {
      id: "소상공인/자영업자용 AI",
      label: "🏪 소상공인/자영업자용 AI",
      icon: <Store size={20} />,
    },
    {
      id: "비즈니스/생산성 전문가용 AI",
      label: "💼 비즈니스/생산성 전문가용 AI",
      icon: <Briefcase size={20} />,
    },
    {
      id: "데이터 과학자용 AI",
      label: "📊 데이터 과학자용 AI",
      icon: <Database size={20} />,
    },
    {
      id: "일반 협업/문서 도구",
      label: "📁 일반 협업/문서 도구",
      icon: <Folder size={20} />,
    },
    {
      id: "노코드/로우코드 개발 도구",
      label: "🔧 노코드/로우코드 개발 도구",
      icon: <Layers size={20} />,
    },
    {
      id: "자동화/워크플로우 도구",
      label: "⚡ 자동화/워크플로우 도구",
      icon: <Zap size={20} />,
    },
  ];

  const currentCategories =
    categoryType === "function" ? functionCategories : jobCategories;

  return (
    <div className="w-[280px] h-full bg-background border-r flex flex-col fixed left-0 top-16 bottom-0 overflow-y-auto z-20">
      <div className="p-4">
        <div className="mb-6">
          <Tabs value={categoryType} onValueChange={setCategoryType}>
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="function" className="text-xs">
                기능별 AI
              </TabsTrigger>
              <TabsTrigger value="job" className="text-xs">
                직무별 AI
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="mb-4">
          <Button
            variant={activeCategory === "" ? "default" : "ghost"}
            className="w-full justify-start mb-2"
            onClick={() => onCategorySelect("")}
          >
            <Home size={16} className="mr-2" />
            전체 서비스
          </Button>
        </div>

        <div className="space-y-1">
          {currentCategories.map((category) => (
            <CategoryItem
              key={category.id}
              icon={category.icon}
              label={category.label}
              active={activeCategory === category.id}
              onClick={() => onCategorySelect(category.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
