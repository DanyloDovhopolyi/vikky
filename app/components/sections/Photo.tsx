import styled from "styled-components";

const Figure = styled.figure<{ $ratio?: string }>`
  position: relative;
  aspect-ratio: ${({ $ratio }) => $ratio || "4 / 5"};
  overflow: hidden;
  background-color: var(--rule);
  box-shadow: 0 28px 44px -30px rgba(42, 29, 23, 0.5);

  img {
    object-fit: cover;
  }
`;

type PhotoProps = {
  /** CSS aspect-ratio, e.g. "3 / 4". Defaults to 4 / 5. */
  $ratio?: string;
  children: React.ReactNode;
};

/** A clean, still photo. Children fill it (next/image with `fill`). */
export default function Photo({ $ratio, children }: PhotoProps) {
  return <Figure $ratio={$ratio}>{children}</Figure>;
}
