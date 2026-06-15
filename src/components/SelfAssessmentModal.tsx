import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, MinusCircle, XCircle, SkipForward } from 'lucide-react'
import { SelfAssessment, SELF_ASSESSMENT_CONFIG } from '@/data/types'

interface SelfAssessmentModalProps {
  isOpen: boolean
  onSelect: (assessment: SelfAssessment) => void
  onSkip: () => void
}

export default function SelfAssessmentModal({ isOpen, onSelect, onSkip }: SelfAssessmentModalProps) {
  const options: { value: Exclude<SelfAssessment, null>; icon: React.ReactNode; desc: string }[] = [
    {
      value: 'sufficient',
      icon: <CheckCircle className="w-6 h-6" />,
      desc: '准备充分，回答完整',
    },
    {
      value: 'average',
      icon: <MinusCircle className="w-6 h-6" />,
      desc: '基本覆盖，有待完善',
    },
    {
      value: 'insufficient',
      icon: <XCircle className="w-6 h-6" />,
      desc: '准备不足，回答欠缺',
    },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-[#1a1a2e] rounded-3xl border border-white/10 w-full max-w-sm overflow-hidden shadow-2xl">
              <div className="p-6">
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.1 }}
                    className="w-14 h-14 rounded-full bg-[#6366f1]/20 mx-auto mb-4 flex items-center justify-center"
                  >
                    <CheckCircle className="w-7 h-7 text-[#6366f1]" />
                  </motion.div>
                  <h3 className="text-white text-lg font-bold mb-1">作答完成</h3>
                  <p className="text-white/40 text-xs">请快速自评本次作答质量（可跳过）</p>
                </div>

                <div className="space-y-2 mb-4">
                  {options.map((opt, i) => {
                    const config = SELF_ASSESSMENT_CONFIG[opt.value]
                    return (
                      <motion.button
                        key={opt.value}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.05 }}
                        whileHover={{ scale: 1.02, backgroundColor: `${config.color}10` }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelect(opt.value)}
                        className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:border-white/20 border border-transparent transition-all"
                      >
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${config.color}15`, color: config.color }}
                        >
                          {opt.icon}
                        </div>
                        <div className="flex-1 text-left">
                          <p className="text-white text-sm font-medium">{config.label}</p>
                          <p className="text-white/30 text-[11px]">{opt.desc}</p>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onSkip}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white/40 text-sm font-medium hover:text-white/60 hover:bg-white/5 transition-all"
                >
                  <SkipForward className="w-4 h-4" />
                  跳过，查看结果
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
