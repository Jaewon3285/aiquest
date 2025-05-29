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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eye, Edit } from "lucide-react";
import { Announcement } from "@/types/announcement";

interface AnnouncementFormProps {
  announcement?: Announcement;
  onSave: (
    announcement: Omit<Announcement, "id" | "created_at" | "updated_at">,
  ) => void;
  onCancel: () => void;
}

const AnnouncementForm: React.FC<AnnouncementFormProps> = ({
  announcement,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    title: announcement?.title || "",
    content: announcement?.content || "",
    author: announcement?.author || "AI Quest Hub 팀",
    published: announcement?.published ?? true,
    slug: announcement?.slug || "",
  });

  const [activeTab, setActiveTab] = useState("edit");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      alert("제목과 내용은 필수 입력 항목입니다.");
      return;
    }

    // 슬러그 자동 생성 (제목을 기반으로)
    const slug =
      formData.slug ||
      formData.title
        .toLowerCase()
        .replace(/[^a-z0-9가-힣]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");

    onSave({
      ...formData,
      slug,
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  // 마크다운 스타일 텍스트를 HTML로 간단 변환 (미리보기용)
  const formatContent = (content: string) => {
    return content
      .replace(
        /^# (.*$)/gim,
        '<h1 class="text-3xl font-bold mb-4 text-gray-900">$1</h1>',
      )
      .replace(
        /^## (.*$)/gim,
        '<h2 class="text-2xl font-semibold mb-3 mt-6 text-gray-800">$1</h2>',
      )
      .replace(
        /^### (.*$)/gim,
        '<h3 class="text-xl font-medium mb-2 mt-4 text-gray-700">$1</h3>',
      )
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/^- (.*$)/gim, '<li class="ml-4 mb-1">• $1</li>')
      .replace(/\n\n/g, '</p><p class="mb-4">')
      .replace(/^(.*)$/gim, '<p class="mb-4">$1</p>');
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>
          {announcement ? "공지사항 수정" : "새 공지사항 작성"}
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="space-y-4 mb-6">
            {/* 제목 */}
            <div>
              <label className="block text-sm font-medium mb-1">제목 *</label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="공지사항 제목을 입력하세요"
                required
              />
            </div>

            {/* 작성자 */}
            <div>
              <label className="block text-sm font-medium mb-1">작성자</label>
              <Input
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                placeholder="작성자명을 입력하세요"
              />
            </div>

            {/* 슬러그 */}
            <div>
              <label className="block text-sm font-medium mb-1">
                슬러그 (URL 경로)
              </label>
              <Input
                name="slug"
                value={formData.slug}
                onChange={handleInputChange}
                placeholder="URL 경로 (예: welcome, job-tools)"
              />
              <p className="text-xs text-gray-500 mt-1">
                비워두면 제목을 기반으로 자동 생성됩니다.
              </p>
            </div>

            {/* 게시 상태 */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="published"
                checked={formData.published}
                onChange={handleInputChange}
                className="rounded"
              />
              <label className="text-sm font-medium">게시하기</label>
            </div>
          </div>

          {/* 내용 편집/미리보기 탭 */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="edit" className="flex items-center gap-2">
                <Edit className="h-4 w-4" />
                편집
              </TabsTrigger>
              <TabsTrigger value="preview" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                미리보기
              </TabsTrigger>
            </TabsList>

            <TabsContent value="edit" className="mt-4">
              <div>
                <label className="block text-sm font-medium mb-1">내용 *</label>
                <Textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder={`마크다운 형식으로 작성하세요.

예시:
# 제목
## 소제목
### 작은 제목

**굵은 글씨**
*기울임 글씨*

- 목록 항목 1
- 목록 항목 2`}
                  rows={15}
                  className="font-mono text-sm"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  마크다운 문법을 사용할 수 있습니다. (# 제목, ## 소제목,
                  **굵게**, *기울임*, - 목록)
                </p>
              </div>
            </TabsContent>

            <TabsContent value="preview" className="mt-4">
              <div className="border rounded-lg p-6 bg-gray-50 min-h-[400px]">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">
                  {formData.title || "제목을 입력하세요"}
                </h2>
                <div className="text-sm text-gray-600 mb-6">
                  작성자: {formData.author} | 상태:{" "}
                  {formData.published ? "게시됨" : "비공개"}
                </div>
                <div
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: formatContent(
                      formData.content || "내용을 입력하세요",
                    ),
                  }}
                />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button type="button" variant="outline" onClick={onCancel}>
            취소
          </Button>
          <Button type="submit">{announcement ? "수정" : "작성"}</Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default AnnouncementForm;
