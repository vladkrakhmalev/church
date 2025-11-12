import { TImage } from "@shared/types/images";

import { TFaithCard, TScheduleItem } from "../model/homePage.types";
import sundayServiceImage from "../assets/sunday-service.jpg";

export const SCHEDULE_ITEMS: TScheduleItem[] = [
  {
    id: "sunday-service",
    time: "В воскресенье c 11:00 до 14:00",
    title: "Воскресное богослужение",
    description: "Проповедь, прославление, общение",
    images: [
      {
        id: "sunday-service-1",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
      {
        id: "sunday-service-2",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
    ], // TODO: заменить на соответствующее изображение
  },
  {
    id: "small-groups",
    time: "В среду/четверг c 19:00 до 21:00",
    title: "Малые группы",
    description: "Изучение Библии и совместная молитва",
    images: [
      {
        id: "sunday-service-1",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
      {
        id: "sunday-service-2",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
    ], // TODO: заменить на соответствующее изображение
  },
  {
    id: "sunday-school",
    time: "В воскресенье c 13:00 до 14:00",
    title: "Воскресная школа",
    description: "Для детей и подростков",
    images: [
      {
        id: "sunday-service-1",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
      {
        id: "sunday-service-2",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
    ], // TODO: заменить на соответствующее изображение
  },
  {
    id: "prayer-meeting",
    time: "В субботу c 18:00 до 19:00",
    title: "Молитвенное собрание",
    description: "Молитва и общение",
    images: [
      {
        id: "sunday-service-1",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
      {
        id: "sunday-service-2",
        src: sundayServiceImage,
        alt: "Воскресное богослужение",
      },
    ], // TODO: заменить на соответствующее изображение
  },
];

export const FAITH_CARDS: TFaithCard[] = [
  {
    id: "bible",
    title: "Библия",
    description:
      "Священное Писание — единственный авторитет и источник истины для нашей веры и жизни.",
    iconName: "sr-book",
  },
  {
    id: "jesus",
    title: "Иисус Христос",
    description:
      "Верим в Иисуса Христа как Сына Божьего, Спасителя мира, умершего за наши грехи и воскресшего.",
    iconName: "sr-cross-religion",
  },
  {
    id: "salvation",
    title: "Спасение",
    description:
      "Спасение — это дар Божьей благодати через веру в Иисуса Христа, доступный каждому человеку.",
    iconName: "sr-life",
  },
  {
    id: "love",
    title: "Любовь",
    description:
      "Любовь к Богу и ближнему — главная заповедь, определяющая всю нашу жизнь и служение.",
    iconName: "sr-heart",
  },
  {
    id: "church",
    title: "Церковь",
    description:
      "Церковь — это сообщество верующих, призванных поклоняться Богу и служить друг другу.",
    iconName: "sr-church",
  },
  {
    id: "fellowship",
    title: "Общение",
    description:
      "Общение и единство верующих — важная часть христианской жизни и роста в вере.",
    iconName: "sr-users-alt",
  },
];

export const GALLERY_IMAGES: TImage[] = [
  {
    id: "gallery-1",
    src: sundayServiceImage, // TODO: заменить на соответствующее изображение
    alt: "Галерия",
  },
  {
    id: "gallery-2",
    src: sundayServiceImage, // TODO: заменить на соответствующее изображение
    alt: "Галерия",
  },
  {
    id: "gallery-3",
    src: sundayServiceImage, // TODO: заменить на соответствующее изображение
    alt: "Галерия",
  },
  {
    id: "gallery-4",
    src: sundayServiceImage, // TODO: заменить на соответствующее изображение
    alt: "Галерия",
  },
];
