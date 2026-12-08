interface ArticleIngressProps {
  ingress: string;
}

/**
 * Lead paragraph ("ingress" in Swedish journalism) — a short, bold summary
 * shown between the article header and the main body.
 */
export function ArticleIngress({ ingress }: ArticleIngressProps) {
  return (
    <div className="mx-auto max-w-[760px] px-5 pt-10 lg:pt-14">
      <p className="m-0 whitespace-pre-line text-[22px] font-normal leading-[1.45] tracking-[-0.01em] text-ink lg:text-[24px]">
        {ingress}
      </p>
    </div>
  );
}
