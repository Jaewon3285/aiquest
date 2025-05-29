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
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Plus, Trash2, RefreshCw, Clock } from "lucide-react";

interface Service {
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
  update_info?: string;
  cost?: {
    is_free: boolean;
    min_price?: number;
    currency?: string;
  };
}

interface AdminPanelProps {
  services: Service[];
  onAddService: (
    service: Omit<Service, "id" | "rating" | "reviews_count">,
  ) => void;
  onUpdateService: (service: Service) => void;
  onDeleteService: (id: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({
  services,
  onAddService,
  onUpdateService,
  onDeleteService,
}) => {
  const [activeTab, setActiveTab] = useState("services");
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [updateMode, setUpdateMode] = useState<boolean>(false);
  const [newService, setNewService] = useState<Partial<Service>>({
    name: "",
    category: "텍스트 생성 / 챗봇",
    description: "",
    link: "",
    image_url: "",
    tags: [],
    price_policy: "무료",
    country: "미국",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    update_info: "",
    cost: {
      is_free: true,
      min_price: 0,
      currency: "USD",
    },
  });

  const handleAddService = () => {
    if (!newService.name || !newService.description || !newService.link) {
      alert("서비스 이름, 설명, 링크는 필수 입력 항목입니다.");
      return;
    }

    const tagsArray =
      typeof newService.tags === "string"
        ? (newService.tags as string).split(",").map((tag) => tag.trim())
        : newService.tags || [];

    onAddService({
      ...newService,
      tags: tagsArray,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Omit<Service, "id" | "rating" | "reviews_count">);

    // 폼 초기화
    setNewService({
      name: "",
      category: "텍스트 생성 / 챗봇",
      description: "",
      link: "",
      image_url: "",
      tags: [],
      price_policy: "무료",
      country: "미국",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      update_info: "",
      cost: {
        is_free: true,
        min_price: 0,
        currency: "USD",
      },
    });
  };

  const handleUpdateService = () => {
    if (!editingService) return;

    const tagsArray =
      typeof editingService.tags === "string"
        ? (editingService.tags as unknown as string)
            .split(",")
            .map((tag) => tag.trim())
        : editingService.tags;

    // 업데이트 모드인 경우 업데이트 날짜와 정보 갱신
    const updatedService = {
      ...editingService,
      tags: tagsArray,
      updated_at: new Date().toISOString(),
    };

    // 업데이트 모드인 경우에만 업데이트 정보 추가
    if (updateMode && !updatedService.update_info) {
      updatedService.update_info = `${updatedService.name}의 기능 및 성능이 개선되었습니다.`;
    }

    onUpdateService(updatedService);
    setEditingService(null);
    setUpdateMode(false);
  };

  const handleEditService = (service: Service, isUpdateMode = false) => {
    setEditingService({
      ...service,
      tags: Array.isArray(service.tags)
        ? service.tags
        : service.tags.split(","),
    });
    setUpdateMode(isUpdateMode);
  };

  const handleCancelEdit = () => {
    setEditingService(null);
    setUpdateMode(false);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    if (editingService) {
      setEditingService({ ...editingService, [name]: value });
    } else {
      setNewService({ ...newService, [name]: value });
    }
  };

  const categories = [
    "텍스트 생성 / 챗봇",
    "이미지 생성 / 편집",
    "영상 / 오디오 생성",
    "번역 / 언어 학습",
    "코드 생성 / 개발",
    "데이터 분석 / 시각화",
    "노코드 / 로우코드 AI",
    "콘텐츠 / 마케팅",
    "비즈니스 / 생산성",
    "연구 / 교육",
    "산업 특화 AI",
    "음성 인식 / 합성",
    "보안 / 법률 AI",
    "교육 / 학습 AI",
    "생체 / 헬스케어 AI",
    "3D / 디자인 AI",
    "기타 활용",
  ];

  return (
    <div className="container mx-auto p-6 bg-white">
      <h1 className="text-2xl font-bold mb-6">관리자 패널</h1>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="services">서비스 관리</TabsTrigger>
          <TabsTrigger value="add">서비스 추가</TabsTrigger>
          <TabsTrigger value="updates">업데이트 관리</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="mt-6">
          {editingService ? (
            <Card>
              <CardHeader>
                <CardTitle>
                  {updateMode ? "서비스 업데이트" : "서비스 수정"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        서비스명
                      </label>
                      <Input
                        name="name"
                        value={editingService.name}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        카테고리
                      </label>
                      <select
                        name="category"
                        value={editingService.category}
                        onChange={handleInputChange}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                      >
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      설명
                    </label>
                    <Textarea
                      name="description"
                      value={editingService.description}
                      onChange={handleInputChange}
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        링크
                      </label>
                      <Input
                        name="link"
                        value={editingService.link}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        이미지 URL
                      </label>
                      <Input
                        name="image_url"
                        value={editingService.image_url}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        태그 (쉼표로 구분)
                      </label>
                      <Input
                        name="tags"
                        value={
                          Array.isArray(editingService.tags)
                            ? editingService.tags.join(", ")
                            : editingService.tags
                        }
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        가격 정책
                      </label>
                      <Input
                        name="price_policy"
                        value={editingService.price_policy || ""}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      국가
                    </label>
                    <Input
                      name="country"
                      value={editingService.country || ""}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* 비용 정보 */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        무료 사용 가능
                      </label>
                      <select
                        name="is_free"
                        value={editingService.cost?.is_free ? "true" : "false"}
                        onChange={(e) => {
                          setEditingService({
                            ...editingService,
                            cost: {
                              ...editingService.cost,
                              is_free: e.target.value === "true",
                            },
                          });
                        }}
                        className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                      >
                        <option value="true">예</option>
                        <option value="false">아니오</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        최소 가격
                      </label>
                      <Input
                        type="number"
                        name="min_price"
                        value={editingService.cost?.min_price || 0}
                        onChange={(e) => {
                          setEditingService({
                            ...editingService,
                            cost: {
                              ...editingService.cost,
                              min_price: parseFloat(e.target.value),
                            },
                          });
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        통화
                      </label>
                      <Input
                        name="currency"
                        value={editingService.cost?.currency || "USD"}
                        onChange={(e) => {
                          setEditingService({
                            ...editingService,
                            cost: {
                              ...editingService.cost,
                              currency: e.target.value,
                            },
                          });
                        }}
                      />
                    </div>
                  </div>

                  {/* 업데이트 정보 (업데이트 모드일 때만 표시) */}
                  {updateMode && (
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        업데이트 정보
                      </label>
                      <Textarea
                        name="update_info"
                        value={editingService.update_info || ""}
                        onChange={(e) => {
                          setEditingService({
                            ...editingService,
                            update_info: e.target.value,
                          });
                        }}
                        rows={3}
                        placeholder="이번 업데이트에서 변경된 내용을 입력하세요"
                      />
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handleCancelEdit}>
                  취소
                </Button>
                <Button onClick={handleUpdateService}>저장</Button>
              </CardFooter>
            </Card>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>서비스명</TableHead>
                    <TableHead>카테고리</TableHead>
                    <TableHead>설명</TableHead>
                    <TableHead>평점</TableHead>
                    <TableHead>작업</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell className="font-medium">
                        {service.name}
                      </TableCell>
                      <TableCell>{service.category}</TableCell>
                      <TableCell className="max-w-xs truncate">
                        {service.description}
                      </TableCell>
                      <TableCell>{service.rating.toFixed(1)}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditService(service)}
                            title="서비스 수정"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="bg-green-50 hover:bg-green-100 text-green-700 border-green-200"
                            onClick={() => handleEditService(service, true)}
                            title="업데이트 등록"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => onDeleteService(service.id)}
                            title="서비스 삭제"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="add" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>새 서비스 추가</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      서비스명
                    </label>
                    <Input
                      name="name"
                      value={newService.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      카테고리
                    </label>
                    <select
                      name="category"
                      value={newService.category}
                      onChange={handleInputChange}
                      className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">설명</label>
                  <Textarea
                    name="description"
                    value={newService.description}
                    onChange={handleInputChange}
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      링크
                    </label>
                    <Input
                      name="link"
                      value={newService.link}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      이미지 URL
                    </label>
                    <Input
                      name="image_url"
                      value={newService.image_url}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      태그 (쉼표로 구분)
                    </label>
                    <Input
                      name="tags"
                      value={
                        Array.isArray(newService.tags)
                          ? newService.tags.join(", ")
                          : newService.tags
                      }
                      onChange={(e) =>
                        setNewService({
                          ...newService,
                          tags: e.target.value
                            .split(",")
                            .map((tag) => tag.trim()),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      가격 정책
                    </label>
                    <Input
                      name="price_policy"
                      value={newService.price_policy || ""}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">국가</label>
                  <Input
                    name="country"
                    value={newService.country || ""}
                    onChange={handleInputChange}
                  />
                </div>

                {/* 비용 정보 */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      무료 사용 가능
                    </label>
                    <select
                      name="is_free"
                      value={newService.cost?.is_free ? "true" : "false"}
                      onChange={(e) => {
                        setNewService({
                          ...newService,
                          cost: {
                            ...newService.cost,
                            is_free: e.target.value === "true",
                          },
                        });
                      }}
                      className="w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                    >
                      <option value="true">예</option>
                      <option value="false">아니오</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      최소 가격
                    </label>
                    <Input
                      type="number"
                      name="min_price"
                      value={newService.cost?.min_price || 0}
                      onChange={(e) => {
                        setNewService({
                          ...newService,
                          cost: {
                            ...newService.cost,
                            min_price: parseFloat(e.target.value),
                          },
                        });
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      통화
                    </label>
                    <Input
                      name="currency"
                      value={newService.cost?.currency || "USD"}
                      onChange={(e) => {
                        setNewService({
                          ...newService,
                          cost: {
                            ...newService.cost,
                            currency: e.target.value,
                          },
                        });
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleAddService} className="w-full">
                <Plus className="h-4 w-4 mr-2" /> 서비스 추가
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="updates" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>업데이트 관리</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-3">
                    최근 업데이트된 서비스
                  </h3>
                  <div className="space-y-3">
                    {services
                      .filter(
                        (service) =>
                          new Date(service.updated_at) >
                          new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
                      )
                      .sort(
                        (a, b) =>
                          new Date(b.updated_at).getTime() -
                          new Date(a.updated_at).getTime(),
                      )
                      .map((service) => (
                        <div
                          key={service.id}
                          className="flex items-center justify-between border rounded-md p-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 overflow-hidden rounded-md">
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
                              <div className="font-medium">{service.name}</div>
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="h-3 w-3 mr-1" />
                                {new Date(
                                  service.updated_at,
                                ).toLocaleDateString("ko-KR")}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-green-100 text-green-800 border-green-300">
                              업데이트됨
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditService(service, true)}
                            >
                              <Edit className="h-4 w-4 mr-1" />
                              수정
                            </Button>
                          </div>
                        </div>
                      ))}

                    {services.filter(
                      (service) =>
                        new Date(service.updated_at) >
                        new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
                    ).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        최근 30일 내에 업데이트된 서비스가 없습니다.
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-3">
                    업데이트 예정 서비스
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    업데이트가 필요한 서비스를 선택하여 업데이트 정보를
                    등록하세요.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {services
                      .filter(
                        (service) =>
                          new Date(service.updated_at) <=
                          new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
                      )
                      .slice(0, 6)
                      .map((service) => (
                        <Card key={service.id} className="bg-white">
                          <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                              <div className="h-10 w-10 overflow-hidden rounded-md">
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
                            </div>
                            <h3 className="text-lg font-bold mt-2">
                              {service.name}
                            </h3>
                            <p className="text-xs text-gray-500">
                              마지막 업데이트:{" "}
                              {new Date(service.updated_at).toLocaleDateString(
                                "ko-KR",
                              )}
                            </p>
                          </CardHeader>
                          <CardFooter>
                            <Button
                              className="w-full"
                              onClick={() => handleEditService(service, true)}
                            >
                              <RefreshCw className="h-4 w-4 mr-2" />
                              업데이트 등록
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;
