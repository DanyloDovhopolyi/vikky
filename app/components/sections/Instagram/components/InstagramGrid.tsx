import { InstagramGridWrapper } from "../styles";
import { InstagramPost } from "./InstagramPost";

type InstagramPostData = {
  id: number;
  image: string;
  link: string;
  position: string;
  alt: string;
};

type InstagramGridProps = {
  posts: InstagramPostData[];
};

export function InstagramGrid({ posts }: InstagramGridProps) {
  return (
    <InstagramGridWrapper>
      {posts.map((post) => (
        <InstagramPost
          key={post.id}
          image={post.image}
          link={post.link}
          alt={post.alt}
          position={post.position}
        />
      ))}
    </InstagramGridWrapper>
  );
}
