import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center' | 'right';
  className?: string;
  titleColor?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  alignment = 'left',
  className = '',
  titleColor = 'text-gray-900'
}: SectionHeaderProps) {

  const alignClass =
    alignment === 'center'
      ? 'text-center items-center'
      : alignment === 'right'
        ? 'text-center items-center md:text-right md:items-end'
        : 'text-center items-center md:text-left md:items-start';

  return (
    <div className={`flex flex-col ${alignClass} mb-12 ${className}`}>
      {subtitle && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-4"
        >
          {alignment !== 'left' && (
            <div className="h-[1px] w-8 bg-ansar-gold" />
          )}
          <span className="text-ansar-gold tracking-[0.2em] text-xs uppercase font-semibold">
            {subtitle}
          </span>
          {alignment !== 'right' && (
            <div className="h-[1px] w-8 bg-ansar-gold" />
          )}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`text-4xl md:text-5xl font-heading font-bold ${titleColor}`}
      >
        {title}
      </motion.h2>
    </div>
  );
}