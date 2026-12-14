import { SectionContainer } from "@/components/styled/container";
import { Heading4 } from "@/components/styled/text";
import styled from "styled-components";

export const EventsBackground = styled.div`
  position: absolute;
  inset: 0;
  background-color: var(--color-midnight);
  pointer-events: none;
`;

export const EventsSectionContainer = styled(SectionContainer)`
  position: relative;
  min-height: var(--homepage-events-section-container-height);
  justify-content: center;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: var(--homepage-events-section-content-container-gap);
`;

export const EventContainer = styled.div`
  display: flex;
  flex-direction: var(--homepage-events-section-event-container-flex-direction);
  gap: var(--homepage-events-section-event-container-gap);
`;

export const EventCard = styled.div`
  display: flex;
  flex-direction: column;
  width: var(--homepage-events-section-event-card-width);
  min-width: 0;
  gap: var(--homepage-events-section-event-card-gap);
`;

export const EventHeadline = styled.div`
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  gap: var(--homepage-events-section-event-card-headline-gap);
`;

export const EventTitleTag = styled.div`
  overflow-wrap: anywhere;
  padding: var(--homepage-events-section-event-card-event-title-tag-padding);
  border-radius: var(--homepage-events-section-event-card-event-title-tag-border-radius);
  background-color: var(--color-orchid);
`;

export const EventDescription = styled(Heading4)`
  white-space: pre-line;
  overflow-wrap: anywhere;
`;

export const ButtonContainer = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: var(--homepage-events-section-button-container-justify-content);
`;
