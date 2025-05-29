export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  created_at: string;
  updated_at: string;
  published: boolean;
  slug: string;
}

export interface Banner {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  link: string;
  announcement_id?: string;
  order: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AICombination {
  id: string;
  name: string;
  description: string;
  category: string;
  services: string[];
  workflow_steps: WorkflowStep[];
  difficulty: "beginner" | "intermediate" | "advanced";
  estimated_time: string;
  output_type: string;
  tags: string[];
  rating: number;
  reviews_count: number;
  created_at: string;
  updated_at: string;
  creator: string;
}

export interface WorkflowStep {
  step_number: number;
  service_name: string;
  action: string;
  description: string;
  input_from?: string;
  output_to?: string;
  tips?: string;
}
