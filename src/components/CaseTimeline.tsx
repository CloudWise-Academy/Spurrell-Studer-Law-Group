import React from 'react';

interface TimelineStep {
    title: string;
    description: string;
}

interface CaseTimelineProps {
    steps: TimelineStep[];
    title: string;
}

export const CaseTimeline: React.FC<CaseTimelineProps> = ({ steps, title }) => {
    return (
        <div className="my-12">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">{title}</h3>
            <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-200 hidden md:block"></div>

                <div className="space-y-8">
                    {steps.map((step, index) => (
                        <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="flex-1 w-full md:w-1/2 p-4">
                                <div className={`bg-white p-6 rounded-lg shadow-md border border-slate-100 ${index % 2 === 0 ? 'text-left' : 'md:text-right text-left'}`}>
                                    <h4 className="font-bold text-lg text-primary mb-2">{step.title}</h4>
                                    <p className="text-slate-600">{step.description}</p>
                                </div>
                            </div>

                            <div className="z-10 flex items-center justify-center w-10 h-10 bg-primary text-white rounded-full font-bold shadow-lg my-2 md:my-0 mx-4 shrink-0">
                                {index + 1}
                            </div>

                            <div className="flex-1 w-full md:w-1/2 p-4 md:visible invisible">
                                {/* Spacer for the other side */}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
