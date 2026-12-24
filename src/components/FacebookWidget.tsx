import type { FacebookFeed, FacebookPost } from "../utils/api";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

const countFormat = new Intl.NumberFormat("en-US", { notation: "compact" });

const Post = ({ post }: { post: FacebookPost }) => (
  <li className="py-3 border-top">
    {post.message && <p className="small mb-2 tw:line-clamp-4">{post.message}</p>}
    {post.imageUrl && <img src={post.imageUrl} alt="" loading="lazy" className="w-100 rounded object-fit-cover tw:aspect-video mb-2" />}
    <div className="small d-flex align-items-center gap-2">
      <Icon name="like" className="tw:text-blue-700" />
      <span>{countFormat.format(post.likes)} Likes • {countFormat.format(post.comments)} Comments</span>
      <ExternalLink href={post.permalink} className="ms-auto">View post</ExternalLink>
    </div>
  </li>
);

export const FacebookWidget = ({ feed: { page, posts } }: { feed: FacebookFeed }) => (
  <section className="card h-100" aria-label={`${page.name} on Facebook`}>
    <div className="card-body p-4">
      <div className="d-flex align-items-center gap-3 mb-3">
        {page.pictureUrl ? (
          <img src={page.pictureUrl} alt="" width="48" height="48" className="rounded-circle" />
        ) : (
          <Icon name="facebook" className="tw:size-12 tw:text-blue-700" />
        )}
        <div>
          <h2 className="h6 mb-1">{page.name} on Facebook</h2>
          <ExternalLink href={page.url} className="btn btn-sm border bg-white py-0">Follow Page</ExternalLink>
          {page.followers !== null && <span className="small text-secondary ms-2">{countFormat.format(page.followers)} Followers</span>}
        </div>
      </div>
      <ul className="list-unstyled mb-0">{posts.map((post) => <Post key={post.id} post={post} />)}</ul>
      <ExternalLink href={page.url} className="d-inline-flex align-items-center gap-2 fw-medium text-body">
        View on Facebook <Icon name="arrow" />
      </ExternalLink>
    </div>
  </section>
);
