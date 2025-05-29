import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Clock, User, Zap } from "lucide-react";
import { AICombination } from "@/types/announcement";

interface CombinationCardProps {
  combination: AICombination;
  onClick: (combination: AICombination) => void;
}

const CombinationCard: React.FC<CombinationCardProps> = ({
  combination,
  onClick,
}) => {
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

  return (
    <Card className="h-full flex flex-col bg-white hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <Badge className={getDifficultyColor(combination.difficulty)}>
            {getDifficultyText(combination.difficulty)}
          </Badge>
          <div className="flex items-center text-sm text-gray-500">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
            {combination.rating.toFixed(1)}
          </div>
        </div>
        <h3 className="text-lg font-bold line-clamp-2">{combination.name}</h3>
        <p className="text-sm text-gray-600">{combination.category}</p>
      </CardHeader>

      <CardContent className="flex-grow pb-3">
        <p className="text-sm text-gray-700 line-clamp-3 mb-3">
          {combination.description}
        </p>

        <div className="space-y-3">
          {/* 사용 서비스 */}
          <div>
            <p className="text-xs font-medium text-gray-600 mb-1">
              사용 AI 서비스
            </p>
            <div className="flex flex-wrap gap-1">
              {combination.services.slice(0, 3).map((service, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {service}
                </Badge>
              ))}
              {combination.services.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{combination.services.length - 3}
                </Badge>
              )}
            </div>
          </div>

          {/* 메타 정보 */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{combination.estimated_time}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{combination.creator}</span>
            </div>
          </div>

          {/* 태그 */}
          <div className="flex flex-wrap gap-1">
            {combination.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button
          className="w-full"
          onClick={() => onClick(combination)}
          size="sm"
        >
          <Zap className="h-4 w-4 mr-2" />
          워크플로우 보기
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CombinationCard;
