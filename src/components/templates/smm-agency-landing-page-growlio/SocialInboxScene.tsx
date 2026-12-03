
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";

type SocialInboxSceneProps = {
  reduced?: boolean;
};

export default function SocialInboxScene({
  reduced = false,
}: SocialInboxSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const staticMotion = reduced || Boolean(prefersReducedMotion);

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center">
      <motion.div
        className="absolute h-[72%] w-[72%] rounded-full border border-[#20A889]/20"
        animate={
          staticMotion
            ? {}
            : { rotate: 360, scale: [1, 1.04, 1] }
        }
        transition={{
          rotate: { duration: 35, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute h-[56%] w-[56%] rounded-full bg-[#20A889]/20 blur-3xl"
        animate={staticMotion ? {} : { scale: [1, 1.25, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 flex h-44 w-56 items-center justify-center rounded-3xl border border-[#20A889]/40 bg-[#024F47] shadow-[0_25px_70px_rgba(0,0,0,0.3)]"
        animate={
          staticMotion
            ? {}
            : { y: [0, -13, 0], rotate: [0, 2, 0, -2, 0] }
        }
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-4 rounded-2xl border border-white/10" />

        <Mail
          size={92}
          strokeWidth={1.1}
          className="relative z-10 text-[#20A889]"
        />

        <motion.div
          className="absolute -right-5 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-[#20A889] text-white shadow-xl"
          animate={staticMotion ? {} : { y: [0, -7, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <MessageCircle size={27} />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute left-[8%] top-[22%] h-3 w-3 rounded-full bg-[#20A889]"
        animate={staticMotion ? {} : { opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-[20%] right-[10%] h-4 w-4 rounded-full bg-[#20A889]/70"
        animate={staticMotion ? {} : { opacity: [0.3, 1, 0.3], scale: [1, 1.6, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
}
