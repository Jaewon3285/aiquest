import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface BannerItem {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  link: string;
}

interface SlidingBannerProps {
  banners?: BannerItem[];
}

const SlidingBanner: React.FC<SlidingBannerProps> = ({ banners = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // 기본 배너 아이템
  const defaultBanners: BannerItem[] = [
    {
      id: "1",
      title: "AI 퀘스트 허브에 오신 것을 환영합니다",
      description:
        "다양한 AI 서비스를 탐색하고 자신에게 맞는 AI 조합을 찾아보세요",
      bgColor: "from-blue-500 to-purple-600",
      link: "/announcements/welcome",
    },
    {
      id: "2",
      title: "직무별 AI 도구 추천",
      description:
        "마케터, 디자이너, 개발자 등 직무에 맞는 AI 도구를 확인해보세요",
      bgColor: "from-green-500 to-teal-600",
      link: "/announcements/job-tools",
    },
    {
      id: "3",
      title: "소상공인을 위한 AI 활용법",
      description: "매장 홍보부터 고객 관리까지 AI로 비즈니스를 성장시키세요",
      bgColor: "from-orange-500 to-red-600",
      link: "/announcements/small-business",
    },
  ];

  const displayBanners = banners.length > 0 ? banners : defaultBanners;

  // 자동 슬라이딩 효과
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === displayBanners.length - 1 ? 0 : prevIndex + 1,
      );
    }, 5000); // 5초마다 변경

    return () => clearInterval(interval);
  }, [displayBanners.length]);

  const handleBannerClick = (link: string) => {
    // 외부 링크인지 확인
    if (link.startsWith("http")) {
      window.open(link, "_blank");
    } else {
      // 내부 링크는 현재 창에서 이동
      window.location.href = link;
    }
  };

  return (
    <div className="mb-8 overflow-hidden rounded-lg">
      <div className="relative h-48">
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {displayBanners.map((banner) => (
            <div key={banner.id} className="min-w-full w-full flex-shrink-0">
              <div
                className={`bg-gradient-to-r ${banner.bgColor} h-full p-6 text-white cursor-pointer hover:opacity-90 transition-opacity`}
                onClick={() => handleBannerClick(banner.link)}
              >
                <h3 className="text-xl font-bold mb-2">{banner.title}</h3>
                <p className="text-sm opacity-90">{banner.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 인디케이터 */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {displayBanners.map((_, index) => (
            <button
              key={index}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-white"
                  : "bg-white opacity-50 hover:opacity-75"
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlidingBanner;
