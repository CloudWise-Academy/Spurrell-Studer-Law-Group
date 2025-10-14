import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const InjuryEstimator = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    injuryType: "",
    severity: "",
    medical: "",
    liability: "",
    lostWages: ""
  });
  const [result, setResult] = useState({ min: 0, max: 0, range: "" });

  const calculateResult = () => {
    const { injuryType, severity, medical, liability, lostWages } = answers;
    
    let baseMin = 0;
    let baseMax = 0;

    // Injury type baseline
    if (injuryType === "minor") { baseMin = 5000; baseMax = 25000; }
    else if (injuryType === "moderate") { baseMin = 25000; baseMax = 100000; }
    else if (injuryType === "serious") { baseMin = 100000; baseMax = 500000; }
    else if (injuryType === "catastrophic") { baseMin = 500000; baseMax = 2000000; }

    // Severity multiplier
    if (severity === "permanent") { baseMin *= 1.5; baseMax *= 2; }
    else if (severity === "temporary") { baseMin *= 1.2; baseMax *= 1.5; }

    // Medical costs factor
    if (medical === "high") { baseMin += 50000; baseMax += 200000; }
    else if (medical === "moderate") { baseMin += 15000; baseMax += 75000; }

    // Liability clarity
    if (liability === "clear") { baseMin *= 1.3; baseMax *= 1.5; }
    else if (liability === "disputed") { baseMin *= 0.7; baseMax *= 0.9; }

    // Lost wages
    if (lostWages === "significant") { baseMin += 30000; baseMax += 150000; }
    else if (lostWages === "some") { baseMin += 10000; baseMax += 50000; }

    const min = Math.round(baseMin / 1000) * 1000;
    const max = Math.round(baseMax / 1000) * 1000;
    
    let range = "";
    if (max >= 500000) range = "high";
    else if (max >= 100000) range = "moderate";
    else range = "low";

    setResult({ min, max, range });
  };

  const handleSubmit = () => {
    calculateResult();
    setStep(6);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const ResultDisplay = () => {
    return (
      <Card className="p-8 bg-accent/5 border-accent/20">
        <h3 className="text-2xl font-display font-bold mb-4 text-accent">
          Estimated Settlement Range
        </h3>
        <div className="text-center py-8 mb-6">
          <div className="text-5xl font-bold text-accent mb-2">
            {formatCurrency(result.min)} - {formatCurrency(result.max)}
          </div>
          <p className="text-muted-foreground">Potential Compensation Range</p>
        </div>
        
        <div className="space-y-4 mb-6">
          <p className="text-muted-foreground leading-relaxed">
            Based on your injury details, your case falls into a <strong>{result.range === "high" ? "high-value" : result.range === "moderate" ? "moderate-value" : "standard"}</strong> settlement 
            range. However, every case is unique and actual value depends on many factors including:
          </p>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Complete medical records and future treatment needs</li>
            <li>• Documentation of all economic losses (medical bills, lost income, etc.)</li>
            <li>• Strength of liability evidence and witness testimony</li>
            <li>• Insurance policy limits and defendant's assets</li>
            <li>• Jurisdiction and jury verdict history in your area</li>
            <li>• Quality of legal representation and negotiation skills</li>
          </ul>
        </div>

        <div className="bg-muted/30 p-6 rounded-lg mb-6">
          <h4 className="font-semibold mb-3">Maximizing Your Settlement</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Insurance companies often make lowball initial offers. Experienced personal injury attorneys typically recover 
            3-5x more than unrepresented claimants. We fight for full compensation including medical expenses, lost wages, 
            pain and suffering, and future damages.
          </p>
        </div>

        <Link to="/contact">
          <Button size="lg" variant="hero" className="w-full">
            Get Free Case Evaluation
          </Button>
        </Link>
      </Card>
    );
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 rounded-full bg-accent/10 mb-6">
                <DollarSign className="h-12 w-12 text-accent" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Personal Injury Settlement Estimator
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Get an estimate of your potential case value
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto">
              {step < 6 ? (
                <Card className="p-8">
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-muted-foreground mb-2">
                      <span>Question {step} of 5</span>
                      <span>{Math.round((step / 5) * 100)}% Complete</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(step / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  {step === 1 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-display font-bold">
                        What type of injury did you suffer?
                      </h3>
                      <RadioGroup value={answers.injuryType} onValueChange={(value) => setAnswers({...answers, injuryType: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="minor" id="minor" />
                          <Label htmlFor="minor" className="cursor-pointer flex-1">
                            Minor (sprains, bruises, minor cuts - full recovery expected)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="moderate" id="moderate" />
                          <Label htmlFor="moderate" className="cursor-pointer flex-1">
                            Moderate (broken bones, significant soft tissue injury, surgery required)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="serious" id="serious" />
                          <Label htmlFor="serious" className="cursor-pointer flex-1">
                            Serious (herniated discs, joint damage, multiple surgeries, extended recovery)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="catastrophic" id="catastrophic" />
                          <Label htmlFor="catastrophic" className="cursor-pointer flex-1">
                            Catastrophic (spinal cord injury, brain injury, amputation, permanent disability)
                          </Label>
                        </div>
                      </RadioGroup>
                      <Button 
                        onClick={() => setStep(2)} 
                        disabled={!answers.injuryType}
                        className="w-full"
                        size="lg"
                        variant="hero"
                      >
                        Next Question
                      </Button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-display font-bold">
                        Is your injury permanent or temporary?
                      </h3>
                      <RadioGroup value={answers.severity} onValueChange={(value) => setAnswers({...answers, severity: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="permanent" id="permanent" />
                          <Label htmlFor="permanent" className="cursor-pointer flex-1">
                            Permanent injury, disability, or scarring
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="temporary" id="temporary" />
                          <Label htmlFor="temporary" className="cursor-pointer flex-1">
                            Temporary injury with full recovery expected
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="unknown" id="unknown" />
                          <Label htmlFor="unknown" className="cursor-pointer flex-1">
                            Unknown - still treating/recovering
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(3)} 
                          disabled={!answers.severity}
                          className="flex-1"
                          variant="hero"
                        >
                          Next Question
                        </Button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-display font-bold">
                        What are your medical costs?
                      </h3>
                      <RadioGroup value={answers.medical} onValueChange={(value) => setAnswers({...answers, medical: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="low" id="low-medical" />
                          <Label htmlFor="low-medical" className="cursor-pointer flex-1">
                            Under $10,000 in medical bills
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="moderate" id="moderate-medical" />
                          <Label htmlFor="moderate-medical" className="cursor-pointer flex-1">
                            $10,000 - $50,000 in medical bills
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="high" id="high-medical" />
                          <Label htmlFor="high-medical" className="cursor-pointer flex-1">
                            Over $50,000 in medical bills (or expected future costs)
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(4)} 
                          disabled={!answers.medical}
                          className="flex-1"
                          variant="hero"
                        >
                          Next Question
                        </Button>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-display font-bold">
                        How clear is the other party's liability?
                      </h3>
                      <RadioGroup value={answers.liability} onValueChange={(value) => setAnswers({...answers, liability: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="clear" id="clear" />
                          <Label htmlFor="clear" className="cursor-pointer flex-1">
                            Clear liability - other party clearly at fault
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="shared" id="shared" />
                          <Label htmlFor="shared" className="cursor-pointer flex-1">
                            Shared fault - both parties may bear some responsibility
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="disputed" id="disputed" />
                          <Label htmlFor="disputed" className="cursor-pointer flex-1">
                            Disputed liability - other party denies fault
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(3)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(5)} 
                          disabled={!answers.liability}
                          className="flex-1"
                          variant="hero"
                        >
                          Next Question
                        </Button>
                      </div>
                    </div>
                  )}

                  {step === 5 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-display font-bold">
                        Have you lost income due to your injury?
                      </h3>
                      <RadioGroup value={answers.lostWages} onValueChange={(value) => setAnswers({...answers, lostWages: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="none" id="none-wages" />
                          <Label htmlFor="none-wages" className="cursor-pointer flex-1">
                            No lost wages
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="some" id="some-wages" />
                          <Label htmlFor="some-wages" className="cursor-pointer flex-1">
                            Some lost wages (missed days/weeks of work)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="significant" id="significant-wages" />
                          <Label htmlFor="significant-wages" className="cursor-pointer flex-1">
                            Significant lost income (months missed or permanent disability affecting earning capacity)
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(4)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={handleSubmit} 
                          disabled={!answers.lostWages}
                          className="flex-1"
                          variant="hero"
                        >
                          Calculate Estimate
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              ) : (
                <div className="space-y-8">
                  <ResultDisplay />
                  <Card className="p-6 bg-muted/30">
                    <p className="text-sm text-muted-foreground text-center">
                      <strong>Important Disclaimer:</strong> This calculator provides a rough estimate based on general factors. 
                      Actual case values vary significantly based on specific facts, jurisdiction, available insurance, quality of evidence, 
                      and many other factors. This estimate does not constitute legal advice or a guarantee of results. Contact an experienced 
                      personal injury attorney for an accurate case evaluation.
                    </p>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default InjuryEstimator;
