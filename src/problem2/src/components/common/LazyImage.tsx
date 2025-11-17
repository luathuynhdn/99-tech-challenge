import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** fallback image shown if load fails */
  fallbackSrc?: string;
  apiLoading?: boolean;
  imgClassName?: string;
}

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  fallbackSrc,
  className = "",
  imgClassName = "",
  apiLoading,
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const handleLoad = () => {
    setLoaded(true);
  };
  const handleError = () => {
    setError(true);
    setLoaded(true);
  };

  useEffect(() => {
    setError(false);
  }, [src]);

  return (
    <div
      className={twMerge(
        "relative w-full overflow-hidden border bg-surface border-border",
        !loaded || apiLoading
          ? `before:animate-pulse before:content-[''] before:bg-slate-300 
          before:inset-0 before:w-full before:absolute before:z-10`
          : "before:content-none",
        className
      )}
    >
      {!error ? (
        <img
          src={src}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
          className={`
            w-full h-full object-cover transition-opacity duration-200
            ${loaded && !apiLoading ? "opacity-100" : "opacity-0"}
            ${imgClassName}
          `}
          {...rest}
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-surface text-text text-sm">
          <span>
            {fallbackSrc ? (
              <img src={fallbackSrc} alt={alt} />
            ) : (
              "Image not available"
            )}
          </span>
        </div>
      )}
    </div>
  );
};

export default LazyImage;
