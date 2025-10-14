import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const DisabilityAssessment = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    workHistory: "",
    medicalCondition: "",
    treatment: "",
    workAbility: "",
    duration: ""
  });
  const [result, setResult] = useState("");

  const calculateResult = () => {
    const { workHistory, medicalCondition, treatment, workAbility, duration } = answers;
    
    let score = 0;
    if (workHistory === "yes") score += 2;
    if (medicalCondition === "severe") score += 2;
    if (treatment === "ongoing") score += 1;
    if (workAbility === "cannot") score += 2;
    if (duration === "12plus") score += 2;

    if (score >= 7) {
      setResult("strong");
    } else if (score >= 5) {
      setResult("possible");
    } else {
      setResult("unlikely");
    }
  };

  const handleSubmit = () => {
    calculateResult();
    setStep(6);
  };

  const ResultDisplay = () => {
    if (result === "strong") {
      return (
        <Card className="p-8 bg-accent/5 border-accent/20">
          <h3 className="text-2xl font-display font-bold mb-4 text-accent">
            Strong Potential for SSDI Approval
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Based on your answers, you appear to meet the basic requirements for Social Security Disability Insurance. 
            Your work history, medical condition severity, ongoing treatment, and inability to work suggest a strong case 
            for disability benefits.
          </p>
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold">Recommended Next Steps:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Schedule a free consultation to review your complete medical records</li>
              <li>• Gather all medical documentation from your healthcare providers</li>
              <li>• Document your work history for the past 15 years</li>
              <li>• We'll prepare and file a comprehensive SSDI application</li>
              <li>• If previously denied, we'll appeal immediately</li>
            </ul>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="hero" className="w-full">
              Schedule Free Disability Consultation
            </Button>
          </Link>
        </Card>
      );
    } else if (result === "possible") {
      return (
        <Card className="p-8 bg-accent/5 border-accent/20">
          <h3 className="text-2xl font-display font-bold mb-4 text-accent">
            You May Qualify for SSDI Benefits
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Your situation shows potential for SSDI approval, though additional medical evidence may be needed to strengthen 
            your claim. Many cases that initially appear borderline are approved with proper documentation and legal representation.
          </p>
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold">What We'll Evaluate:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Complete medical history and current treatment plans</li>
              <li>• Functional limitations and how they prevent work</li>
              <li>• Work history and transferable skills analysis</li>
              <li>• Additional medical testing or expert opinions needed</li>
              <li>• Strategic approach for strongest possible claim</li>
            </ul>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="hero" className="w-full">
              Get Free Case Evaluation
            </Button>
          </Link>
        </Card>
      );
    } else {
      return (
        <Card className="p-8 bg-accent/5 border-accent/20">
          <h3 className="text-2xl font-display font-bold mb-4 text-accent">
            Let's Discuss Your Situation
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            While your answers suggest SSDI approval may be challenging, every case is unique. You may still qualify, 
            or there may be other disability programs available. Additionally, if your condition is expected to worsen 
            or if you obtain more medical documentation, your chances could improve significantly.
          </p>
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold">We Can Help You:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Determine if you meet SSDI work credit requirements</li>
              <li>• Evaluate alternative programs like SSI</li>
              <li>• Identify medical evidence gaps and how to address them</li>
              <li>• Understand if your condition meets disability listing criteria</li>
              <li>• Plan for future SSDI application if condition worsens</li>
            </ul>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="hero" className="w-full">
              Schedule Free Consultation
            </Button>
          </Link>
        </Card>
      );
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <div className="inline-flex p-4 rounded-full bg-accent/10 mb-6">
                <ClipboardCheck className="h-12 w-12 text-accent" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                SSDI Approval Assessment
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Evaluate your chances of qualifying for Social Security Disability benefits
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
                        Have you worked and paid Social Security taxes?
                      </h3>
                      <p className="text-muted-foreground">
                        SSDI requires sufficient work history (typically 5 of the last 10 years)
                      </p>
                      <RadioGroup value={answers.workHistory} onValueChange={(value) => setAnswers({...answers, workHistory: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="yes" id="yes-work" />
                          <Label htmlFor="yes-work" className="cursor-pointer flex-1">
                            Yes, I have substantial work history paying into Social Security
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="limited" id="limited-work" />
                          <Label htmlFor="limited-work" className="cursor-pointer flex-1">
                            Limited work history or gaps in employment
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="no" id="no-work" />
                          <Label htmlFor="no-work" className="cursor-pointer flex-1">
                            Little to no work history
                          </Label>
                        </div>
                      </RadioGroup>
                      <Button 
                        onClick={() => setStep(2)} 
                        disabled={!answers.workHistory}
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
                        How severe is your medical condition?
                      </h3>
                      <RadioGroup value={answers.medicalCondition} onValueChange={(value) => setAnswers({...answers, medicalCondition: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="severe" id="severe" />
                          <Label htmlFor="severe" className="cursor-pointer flex-1">
                            Severe - I cannot perform any substantial work due to my condition
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="moderate" id="moderate" />
                          <Label htmlFor="moderate" className="cursor-pointer flex-1">
                            Moderate - I can do some activities but very limited work
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="mild" id="mild" />
                          <Label htmlFor="mild" className="cursor-pointer flex-1">
                            Mild - My condition affects me but I can still work with modifications
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(3)} 
                          disabled={!answers.medicalCondition}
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
                        Are you receiving ongoing medical treatment?
                      </h3>
                      <RadioGroup value={answers.treatment} onValueChange={(value) => setAnswers({...answers, treatment: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="ongoing" id="ongoing" />
                          <Label htmlFor="ongoing" className="cursor-pointer flex-1">
                            Yes, regular treatment from doctors/specialists
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="occasional" id="occasional" />
                          <Label htmlFor="occasional" className="cursor-pointer flex-1">
                            Occasional visits but not consistent treatment
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="minimal" id="minimal" />
                          <Label htmlFor="minimal" className="cursor-pointer flex-1">
                            Little or no recent medical treatment
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(4)} 
                          disabled={!answers.treatment}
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
                        Can you perform your past work?
                      </h3>
                      <RadioGroup value={answers.workAbility} onValueChange={(value) => setAnswers({...answers, workAbility: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="cannot" id="cannot" />
                          <Label htmlFor="cannot" className="cursor-pointer flex-1">
                            No, my condition prevents me from doing my past work
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="limited" id="limited-ability" />
                          <Label htmlFor="limited-ability" className="cursor-pointer flex-1">
                            I could do it with significant modifications or part-time
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="can" id="can" />
                          <Label htmlFor="can" className="cursor-pointer flex-1">
                            Yes, I could still perform my past work
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(3)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(5)} 
                          disabled={!answers.workAbility}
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
                        How long has your condition affected your ability to work?
                      </h3>
                      <p className="text-muted-foreground">
                        SSDI requires conditions expected to last at least 12 months or result in death
                      </p>
                      <RadioGroup value={answers.duration} onValueChange={(value) => setAnswers({...answers, duration: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="12plus" id="12plus" />
                          <Label htmlFor="12plus" className="cursor-pointer flex-1">
                            12 months or longer (or expected to last 12+ months)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="6to12" id="6to12" />
                          <Label htmlFor="6to12" className="cursor-pointer flex-1">
                            6-12 months
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="under6" id="under6" />
                          <Label htmlFor="under6" className="cursor-pointer flex-1">
                            Less than 6 months
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(4)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={handleSubmit} 
                          disabled={!answers.duration}
                          className="flex-1"
                          variant="hero"
                        >
                          See Results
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
                      <strong>Disclaimer:</strong> This assessment provides general guidance based on common SSDI criteria. 
                      Actual eligibility depends on many factors including specific medical conditions, detailed work history, 
                      age, education, and transferable skills. Results do not constitute legal advice or guarantee approval. 
                      Schedule a free consultation for a comprehensive evaluation by an experienced disability attorney.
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

export default DisabilityAssessment;
