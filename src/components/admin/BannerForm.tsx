import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Banner, Announcement } from "@/types/announcement";

interface BannerFormProps {
  banner?: Banner;
  announcements: Announcement[];
  onSave: (banner: Omit<Banner, "id" | "created_at" | "updated_at">) => void;
  onCancel: () => void;
}

const BannerForm: React.FC<BannerFormProps> = ({
  banner,
  announcements,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    title: banner?.title || "",
    description: banner?.description || "",
    bgColor: banner?.bgColor || "from-blue-500 to-purple-600",
    link: banner?.link || "",
    announcement_id: banner?.announcement_id || "",
    order: banner?.order || 1,
    active: banner?.active ?? true,
  });

  const bgColorOptions = [
    {
      value: "from-blue-500 to-purple-600",
      label: "블루-퍼플",
      preview: "bg-gradient-to-r from-blue-500 to-purple-600",
    },
    {
      value: "from-green-500 to-teal-600",
      label: "그린-틸",
      preview: "bg-gradient-to-r from-green-500 to-teal-600",
    },
    {
      value: "from-orange-500 to-red-600",
      label: "오렌지-레드",
      preview: "bg-gradient-to-r from-orange-500 to-red-600",
    },
    {
      value: "from-purple-500 to-pink-600",
      label: "퍼플-핑크",
      preview: "bg-gradient-to-r from-purple-500 to-pink-600",
    },
    {
      value: "from-indigo-500 to-blue-600",
      label: "인디고-블루",
      preview: "bg-gradient-to-r from-indigo-500 to-blue-600",
    },
    {
      value: "from-yellow-500 to-orange-600",
      label: "옐로우-오렌지",
      preview: "bg-gradient-to-r from-yellow-500 to-orange-600",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      alert("제목과 설명은 필수 입력 항목입니다.");
      return;
    }
    onSave(formData);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : type === "number"
            ? parseInt(value) || 0
            : value,
    }));
  };

  const handleAnnouncementSelect = (announcementId: string) => {
    const announcement = announcements.find((a) => a.id === announcementId);
    if (announcement) {
      setFormData((prev) => ({
        ...prev,
        announcement_id: announcementId,
        link: `/announcements/${announcement.slug}`,
        title: announcement.title,
        description: announcement.content.substring(0, 100) + "...",
      }));
    }
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>{banner ? "배너 수정" : "새 배너 추가"}</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {/* 공지사항 연결 */}
          <div>
            <label className="block text-sm font-medium mb-2">
              연결할 공지사항 (선택)
            </label>
            <select
              value={formData.announcement_id}
              onChange={(e) => handleAnnouncementSelect(e.target.value)}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
            >
              <option value="">직접 입력</option>
              {announcements.map((announcement) => (
                <option key={announcement.id} value={announcement.id}>
                  {announcement.title}
                </option>
              ))}
            </select>
          </div>

          {/* 제목 */}
          <div>
            <label className="block text-sm font-medium mb-1">제목 *</label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="배너 제목을 입력하세요"
              required
            />
          </div>

          {/* 설명 */}
          <div>
            <label className="block text-sm font-medium mb-1">설명 *</label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="배너 설명을 입력하세요"
              rows={3}
              required
            />
          </div>

          {/* 배경색 */}
          <div>
            <label className="block text-sm font-medium mb-2">배경색</label>
            <div className="grid grid-cols-2 gap-2">
              {bgColorOptions.map((option) => (
                <div
                  key={option.value}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.bgColor === option.value
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, bgColor: option.value }))
                  }
                >
                  <div className={`h-8 rounded ${option.preview} mb-2`}></div>
                  <p className="text-sm font-medium">{option.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 링크 */}
          <div>
            <label className="block text-sm font-medium mb-1">링크</label>
            <Input
              name="link"
              value={formData.link}
              onChange={handleInputChange}
              placeholder="클릭 시 이동할 링크 (예: /announcements/welcome)"
            />
          </div>

          {/* 순서 */}
          <div>
            <label className="block text-sm font-medium mb-1">표시 순서</label>
            <Input
              name="order"
              type="number"
              value={formData.order}
              onChange={handleInputChange}
              min="1"
            />
          </div>

          {/* 활성화 상태 */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="active"
              checked={formData.active}
              onChange={handleInputChange}
              className="rounded"
            />
            <label className="text-sm font-medium">배너 활성화</label>
          </div>

          {/* 미리보기 */}
          <div>
            <label className="block text-sm font-medium mb-2">미리보기</label>
            <div
              className={`bg-gradient-to-r ${formData.bgColor} p-6 rounded-lg text-white`}
            >
              <h3 className="text-xl font-bold mb-2">
                {formData.title || "배너 제목"}
              </h3>
              <p className="text-sm opacity-90">
                {formData.description || "배너 설명"}
              </p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={onCancel}>
            취소
          </Button>
          <Button type="submit">{banner ? "수정" : "추가"}</Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default BannerForm;
