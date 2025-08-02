import * as motion from "motion/react-client";

export const MobileMenuToggle = ({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) => {
  return (
    <button
      onClick={onToggle}
      className="lg:hidden p-2 z-50 relative"
      aria-label="Toggle menu"
    >
      {/* Lines morph into an X */}
      <motion.span
        className="block h-0.5 w-6 bg-black mb-1 rounded"
        animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.span
        className="block h-0.5 w-6 bg-black mb-1 rounded"
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.span
        className="block h-0.5 w-6 bg-black rounded"
        animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </button>
  );
};
