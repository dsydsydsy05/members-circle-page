import landscapeSmall from "@/assets/dali/landscape-960.webp";
import landscapeLarge from "@/assets/dali/landscape-1600.webp";

interface DaliArtProps {
  className: string;
  hero?: boolean;
}

/** The Cangshan, Erhai and Bai architecture engraving, with the print filters baked in. */
export function DaliArt({ className, hero = false }: DaliArtProps) {
  const image = (
    <img
      className={className}
      src={landscapeSmall}
      width={960}
      height={432}
      alt=""
      decoding="async"
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
    />
  );

  return hero ? (
    <picture>
      <source media="(min-width: 761px)" srcSet={landscapeLarge} width={1600} height={720} />
      {image}
    </picture>
  ) : (
    image
  );
}
