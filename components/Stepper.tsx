'use client'

interface Step {
  title: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
}

export default function Stepper({ steps = [], currentStep = 0 }: StepperProps) {
  if (!steps || steps.length === 0) {
    return null
  }

  return (
    <div className="w-full py-6 md:py-8">
      <div className="max-w-xl mx-auto px-4">
        <div className="flex items-center justify-center">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep
            const isCurrent = index === currentStep
            const isUpcoming = index > currentStep

            return (
              <div key={index} className="flex items-center">
                {/* Step Container */}
                <div className="flex flex-col items-center">
                  {/* Step Circle */}
                  <div
                    className={`
                      relative z-10 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full border-2 
                      flex items-center justify-center font-mono font-bold text-sm sm:text-base md:text-lg 
                      transition-all duration-300
                      ${isCompleted ? 'bg-primary-600 border-primary-600 text-white' : ''}
                      ${isCurrent ? 'bg-primary-500 border-primary-500 text-white scale-110 shadow-lg shadow-primary-500/50' : ''}
                      ${isUpcoming ? 'bg-dark-800 border-dark-600 text-dark-500' : ''}
                    `}
                  >
                    {isCompleted ? (
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                  
                  {/* Step Label */}
                  <div className="mt-2 sm:mt-3 text-center max-w-[80px] sm:max-w-[100px]">
                    <p
                      className={`
                        text-[10px] sm:text-xs md:text-sm font-semibold transition-colors leading-tight
                        ${isCurrent ? 'text-white' : isCompleted ? 'text-gray-300' : 'text-gray-500'}
                      `}
                    >
                      {step.title}
                    </p>
                    {step.description && (
                      <p className="text-[8px] sm:text-[10px] text-gray-500 mt-0.5 sm:mt-1 hidden sm:block leading-tight">
                        {step.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="relative flex-shrink-0 h-0.5 w-12 sm:w-16 md:w-20 mx-2 sm:mx-3 md:mx-4 mb-8 sm:mb-10 md:mb-12">
                    <div className="absolute inset-0 bg-dark-700 rounded-full" />
                    <div
                      className={`
                        absolute inset-0 transition-all duration-500 rounded-full
                        ${index < currentStep ? 'bg-primary-600' : 'bg-transparent'}
                      `}
                      style={{
                        width: index < currentStep ? '100%' : '0%'
                      }}
                    />  
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}