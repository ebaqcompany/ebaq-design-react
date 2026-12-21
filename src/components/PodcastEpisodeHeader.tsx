import { BiLeftArrowAlt } from "react-icons/bi";
import { Link } from "react-router-dom";
import type { PodcastEpisode } from "../content/podcast";

export const PodcastEpisodeHeader = ({ episode }: { episode: PodcastEpisode }) => {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container grid gap-x-20 gap-y-12 xl:grid-cols-2">
        <div className="mx-auto flex size-full max-w-lg flex-col items-start justify-start">
          <div className="mb-5 flex w-full flex-wrap items-center justify-start gap-2.5 md:mb-6">
            <Link
              to="/podcast"
              className="button-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
            >
              <BiLeftArrowAlt className="size-4 shrink-0" aria-hidden="true" />
              <span>Podcast</span>
            </Link>
            {episode.episodeNumber ? <p className="rounded-full border border-black/20 px-3 py-1 text-sm font-normal text-black/70">Episode {episode.episodeNumber}</p> : null}
          </div>
          <h1>{episode.title}</h1>
          <p className="mt-5 rounded-full border border-black/20 px-3 py-1 text-sm font-normal md:mt-6">with {episode.guest}</p>
        </div>
        <div className="mx-auto aspect-video w-full overflow-hidden bg-background-secondary xl:self-center"><img loading="eager" fetchPriority="high" src={episode.heroImage.src || episode.image.src || "/ebaqdesign-logo-big.svg"} onError={(event) => { event.currentTarget.src = "/ebaqdesign-logo-big.svg"; }} alt={episode.heroImage.alt ?? episode.title} className="size-full object-cover" /></div>
      </div>
    </section>
  );
};
