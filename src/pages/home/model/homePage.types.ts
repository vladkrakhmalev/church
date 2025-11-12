import { TImage } from "@shared/types/images";

export type TFaithCard = {
  id: string;
  title: string;
  description: string;
  iconName: string;
};

export type TScheduleItem = {
  id: string;
  time: string;
  title: string;
  description: string;
  images: TImage[];
};

export type TContactCard = {
  id: string;
  type: "phone" | "email" | "location";
  title: string;
  description: string;
  value: string;
  iconName: "phone" | "email" | "location";
};
