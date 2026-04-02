import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { FiCheckCircle, FiShield, FiTruck } from 'react-icons/fi';

const reviews = [
  { id: 1, name: 'Ali Khan', text: 'The lifting belt is top-notch quality. Best support I\'ve ever had during heavy squats.', rating: 5 },
  { id: 2, name: 'Zainab T.', text: 'Love the compression tights! They are totally squat-proof and extremely comfortable for HIIT.', rating: 5 },
  { id: 3, name: 'Hassan R.', text: 'Fast delivery and authentic gear. Hustlers Only is my new go-to fitness brand in Pakistan.', rating: 5 }
];

const badges = [
  { icon: <FiTruck />, text: 'COD Available' },
  { icon: <FiCheckCircle />, text: 'Easy Returns' },
  { icon: <FiShield />, text: '100% Authentic' }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-screen-xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-heading text-3xl md:text-5xl font-bold uppercase tracking-wider text-white mb-4">
          Built on <span className="text-[#e63946]">Trust</span>
        </h2>
        <p className="text-gray-400">Join thousands of athletes performing at their peak.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-20 text-white">
        {badges.map((badge, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center text-center gap-3"
          >
            <div className="text-4xl text-[#e63946]">{badge.icon}</div>
            <span className="font-bold uppercase tracking-widest text-sm">{badge.text}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((review, i) => (
          <motion.div 
            key={review.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#111] border border-white/10 p-8 flex flex-col items-center text-center rounded-sm hover:-translate-y-2 transition-transform duration-300 shadow-xl"
          >
            <div className="flex gap-1 text-[#e63946] mb-4">
              {[...Array(review.rating)].map((_, idx) => <FaStar key={idx} />)}
            </div>
            <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
            <span className="text-white font-bold tracking-widest uppercase mt-auto">- {review.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
