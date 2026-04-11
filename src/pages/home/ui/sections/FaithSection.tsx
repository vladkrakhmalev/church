"use client";

import { Button } from "@shared/ui/button";
import { Icon } from "@shared/ui/icon";
import { Transition } from "@shared/ui/transition";

import { FAITH_CARDS } from "../../config/homePageConstants";

import "./FaithSection.css";

export const FaithSection = (): JSX.Element => (
  <section className="section" id="faith">
    <div className="container column">
      <Transition className="faith-section__header">
        <div className="faith-section__content">
          <h2 className="h2">Основы нашей веры</h2>
          <p className="text">
            Простые, но важные истины, на которых построена наша вера и жизнь
            церкви
          </p>
        </div>

        {/* TODO: Добавить ссылку на страницу с подробным учением */}
        <Button
          icon="rr-arrow-up-right-from-square"
          variant="primary"
          href="https://baptist.org.ru/faith/verouchenie"
          shouldOpenInNewTab
        >
          Подробнее о нашем учении
        </Button>
      </Transition>

      <Transition isOpacity className="faith-section__cards">
        {FAITH_CARDS.map((card) => (
          <Transition key={card.id} isChildren className="faith-section__card">
            <Icon name={card.iconName} className="faith-section__card-icon" />
            <h3 className="h3">{card.title}</h3>
            <p className="text">{card.description}</p>
          </Transition>
        ))}
      </Transition>
    </div>
  </section>
);
