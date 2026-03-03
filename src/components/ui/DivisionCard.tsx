import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface DivisionCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  delay: number;
}

export default function DivisionCard({
  title,
  description,
  image,
  link,
  delay,
}: DivisionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      {/* Background Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Softer Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ansar-purple/50 via-ansar-purple/30 to-transparent transition-all duration-500 group-hover:from-ansar-purple/60 group-hover:via-ansar-purple/40" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 p-6 text-white z-10">
        <h3 className="text-xl font-heading font-bold text-ansar-gold mb-2">
  {title}
</h3>
        <p className="text-sm text-white/80 mb-4 leading-relaxed">
          {description}
        </p>

        <Link
          to={link}
          className="relative inline-flex items-center text-sm font-semibold group-hover:text-ansar-gold transition-colors"
        >
          Explore Enterprise
          <ArrowRight
            size={14}
            className="ml-2 group-hover:translate-x-1 transition-transform"
          />

          {/* Animated Border Line */}
          <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-ansar-gold transition-all duration-500 group-hover:w-full" />
        </Link>
      </div>
    </motion.div>
  );
}