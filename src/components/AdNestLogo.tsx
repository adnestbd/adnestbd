
type AdNestLogoProps = {
  iconSize?: number;
  textSize?: number;
  gap?: number;
  color?: string;
};

export default function AdNestLogo({
  iconSize = 55,
  textSize = 94,
  gap = 12,
  color = "#024f47",
}: AdNestLogoProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: `${gap}px`,
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="180 280 940 650"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M710 281 L554 281 L539 283 L356 684 L400 661 L446 643 L512 623 L553 613 L628 451 L633 457 L691 568 L697 567 L761 540 L824 508 Z" fill={color} />
        <path d="M517 749 L400 780 L354 797 L316 816 L294 831 L268 856 L249 882 L224 925 L432 925 Z" fill={color} />
        <path d="M726 678 L837 925 L1049 925 L942 729 L868 586 L830 617 L800 638 L766 658 Z" fill={color} />
        <path d="M1000 405 L940 460 L893 497 L840 532 L776 566 L719 591 L649 617 L567 643 L486 665 L416 688 L372 706 L310 739 L282 758 L257 778 L236 798 L219 818 L204 840 L194 860 L185 886 L182 907 L190 890 L203 870 L215 855 L238 832 L271 807 L321 780 L362 763 L409 747 L516 719 L610 687 L726 643 L763 625 L818 592 L859 561 L926 501 L966 458 L986 430 Z" fill={color} />
        <path d="M1113 297 L934 369 L979 377 L1022 391 L1045 427 L1064 469 Z" fill={color} />
      </svg>

      <span
        style={{
          fontFamily: '"Goudy Bookletter 1911", Georgia, serif',
          fontSize: `${textSize}px`,
          fontWeight: 700,
          lineHeight: "0.85",
          color: color,
        }}
      >
        AdNest
      </span>
    </div>
  );
}
