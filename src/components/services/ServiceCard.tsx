import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ExternalLink, Info } from "lucide-react";
import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  onClick: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  // Return a placeholder card if service is undefined
  if (!service) {
    return (
      <Card className="h-full flex flex-col bg-white">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <div className="h-12 w-12 overflow-hidden rounded-md bg-gray-200"></div>
          </div>
          <h3 className="text-lg font-bold mt-2">Loading...</h3>
          <p className="text-xs text-gray-500">Please wait</p>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-gray-700 line-clamp-3">
            Loading service information
          </p>
        </CardContent>
        <CardFooter className="pt-0 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" disabled>
            <Info className="h-4 w-4 mr-1" />
            자세히 보기
          </Button>
          <Button size="sm" className="flex-1" disabled>
            <ExternalLink className="h-4 w-4 mr-1" />
            방문하기
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col bg-white">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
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
          {new Date(service.created_at) >
            new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) && (
            <Badge className="bg-blue-500">New</Badge>
          )}
          {new Date(service.updated_at) >
            new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) && (
            <Badge className="bg-green-500">Updated</Badge>
          )}
        </div>
        <h3 className="text-lg font-bold mt-2">{service.name}</h3>
        <p className="text-xs text-gray-500">{service.category}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-gray-700 line-clamp-3">
          {service.description}
        </p>
        <div className="flex items-center mt-2">
          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm ml-1">{service.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-500 ml-1">
            ({service.reviews_count} 리뷰)
          </span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {service.cost?.is_free && (
            <Badge className="bg-green-100 text-green-800 border-green-300 text-xs">
              무료
            </Badge>
          )}
          {service.cost?.min_price && (
            <Badge className="bg-blue-100 text-blue-800 border-blue-300 text-xs">
              {service.cost.min_price}
              {service.cost.currency || "원"}
            </Badge>
          )}
          {service.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {service.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{service.tags.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="pt-0 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onClick(service)}
        >
          <Info className="h-4 w-4 mr-1" />
          자세히 보기
        </Button>
        <Button
          size="sm"
          className="flex-1"
          onClick={() => window.open(service.link, "_blank")}
        >
          <ExternalLink className="h-4 w-4 mr-1" />
          방문하기
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
