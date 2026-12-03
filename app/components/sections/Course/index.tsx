"use client";

import { Container } from "@/app/components/ui";
import { CourseSection, CourseContainer } from "./styles";
import { CoursePreview } from "./components";

export default function Course() {
  return (
    <CourseSection id="course">
      <Container>
        <CourseContainer>
          <CoursePreview />
        </CourseContainer>
      </Container>
    </CourseSection>
  );
}
