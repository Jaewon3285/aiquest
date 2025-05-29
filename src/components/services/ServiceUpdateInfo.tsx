import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

interface ServiceUpdateInfoProps {
  name: string;
  updateDate: string;
  updateInfo?: string;
  showDetails?: boolean;
}

const ServiceUpdateInfo: React.FC<ServiceUpdateInfoProps> = ({
  name,
  updateDate,
  updateInfo = "최신 기능 및 성능 개선이 적용되었습니다.",
  showDetails = true,
}) => {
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
    <Card className="bg-white border-l-4 border-l-green-500">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">{name} 업데이트</CardTitle>
          <Badge variant="outline" className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDate(updateDate)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-700">
          {showDetails ? updateInfo : "최신 업데이트가 적용되었습니다."}
        </p>
      </CardContent>
    </Card>
  );
};

export default ServiceUpdateInfo;
