import { Slider } from "@shared/ui/slider";
import { TImage } from "@shared/types/images";
import { Transition } from "@shared/ui/transition";

import { GALLERY_IMAGES } from "../../config/homePageConstants";

import "./GallerySection.css";

export const GallerySection = (): JSX.Element => {
  const renderSlide = (image: TImage) => (
    <img src={image.src} alt={image.alt} className="gallery-section__image" />
  );

  return (
    <section id="gallery" className="section">
      <Transition className="container column">
        <div className="column _smaller">
          <h2 className="h2">Галерия</h2>
          <p className="text">
            Посмотрите наши последние фотографии и видео из наших мероприятий
          </p>
        </div>

        <Slider
          options={{ loop: true, align: "center" }}
          slidesContent={GALLERY_IMAGES}
          shouldShowArrows
          shouldAutoPlay
          className="gallery-section__slider"
          slideClassName="gallery-section__slide"
          renderKey={(image) => image.id}
          renderSlide={renderSlide}
        />
      </Transition>
    </section>
  );
};
