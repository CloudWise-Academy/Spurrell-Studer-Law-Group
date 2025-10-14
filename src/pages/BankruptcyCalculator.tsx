import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const BankruptcyCalculator = () => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    income: "",
    dependents: "",
    homeOwnership: "",
    debt: "",
    foreclosure: ""
  });
  const [result, setResult] = useState("");

  const calculateResult = () => {
    const { income, homeOwnership, foreclosure, debt } = answers;
    
    if (foreclosure === "yes") {
      setResult("chapter13");
    } else if (income === "below" && homeOwnership === "no") {
      setResult("chapter7");
    } else if (income === "above" && debt === "high") {
      setResult("chapter13");
    } else if (income === "below") {
      setResult("chapter7");
    } else {
      setResult("consult");
    }
  };

  const handleSubmit = () => {
    calculateResult();
    setStep(6);
  };

  const ResultDisplay = () => {
    if (result === "chapter7") {
      return (
        <Card className="p-8 bg-accent/5 border-accent/20">
          <h3 className="text-2xl font-display font-bold mb-4 text-accent">
            You May Qualify for Chapter 7 Bankruptcy
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Based on your answers, Chapter 7 bankruptcy may be the best option for you. Chapter 7 can eliminate most 
            unsecured debts in 3-4 months with no repayment plan. You'll likely keep your assets through Tennessee 
            exemptions.
          </p>
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold">Next Steps:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Schedule a free consultation to verify eligibility</li>
              <li>• Gather recent pay stubs and tax returns</li>
              <li>• List all debts and creditors</li>
              <li>• We'll calculate your exact means test results</li>
            </ul>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="hero" className="w-full">
              Schedule Free Chapter 7 Consultation
            </Button>
          </Link>
        </Card>
      );
    } else if (result === "chapter13") {
      return (
        <Card className="p-8 bg-accent/5 border-accent/20">
          <h3 className="text-2xl font-display font-bold mb-4 text-accent">
            Chapter 13 Bankruptcy Appears Best for Your Situation
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Based on your answers, Chapter 13 bankruptcy may be ideal for you. Chapter 13 allows you to keep your home, 
            catch up on missed payments through a 3-5 year plan, and eliminate remaining unsecured debt. It's especially 
            helpful for stopping foreclosure.
          </p>
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold">Next Steps:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Schedule a free consultation to discuss repayment options</li>
              <li>• Calculate affordable monthly payment amounts</li>
              <li>• Review foreclosure timeline if applicable</li>
              <li>• We'll create a customized Chapter 13 plan</li>
            </ul>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="hero" className="w-full">
              Schedule Free Chapter 13 Consultation
            </Button>
          </Link>
        </Card>
      );
    } else {
      return (
        <Card className="p-8 bg-accent/5 border-accent/20">
          <h3 className="text-2xl font-display font-bold mb-4 text-accent">
            Let's Discuss Your Options
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Your situation requires personalized analysis. You may qualify for bankruptcy, or you might have other debt 
            relief options. Schedule a free consultation so we can review your complete financial picture and recommend 
            the best path forward.
          </p>
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold">What We'll Review:</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Complete income and expense analysis</li>
              <li>• All debts and creditor actions</li>
              <li>• Asset protection strategies</li>
              <li>• Chapter 7 vs Chapter 13 comparison</li>
              <li>• Alternative debt relief options</li>
            </ul>
          </div>
          <Link to="/contact">
            <Button size="lg" variant="hero" className="w-full">
              Schedule Free Bankruptcy Consultation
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
                <Calculator className="h-12 w-12 text-accent" />
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Bankruptcy Eligibility Calculator
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Answer a few questions to see if you qualify for bankruptcy relief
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
                        What is your approximate household income?
                      </h3>
                      <RadioGroup value={answers.income} onValueChange={(value) => setAnswers({...answers, income: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="below" id="below" />
                          <Label htmlFor="below" className="cursor-pointer flex-1">
                            Below Tennessee median income (typically under $55k for single, $70k for couple)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="above" id="above" />
                          <Label htmlFor="above" className="cursor-pointer flex-1">
                            Above Tennessee median income
                          </Label>
                        </div>
                      </RadioGroup>
                      <Button 
                        onClick={() => setStep(2)} 
                        disabled={!answers.income}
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
                        How many dependents do you have?
                      </h3>
                      <RadioGroup value={answers.dependents} onValueChange={(value) => setAnswers({...answers, dependents: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="none" id="none" />
                          <Label htmlFor="none" className="cursor-pointer flex-1">None</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="one-two" id="one-two" />
                          <Label htmlFor="one-two" className="cursor-pointer flex-1">1-2 dependents</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="three-plus" id="three-plus" />
                          <Label htmlFor="three-plus" className="cursor-pointer flex-1">3 or more dependents</Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(3)} 
                          disabled={!answers.dependents}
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
                        Do you own a home?
                      </h3>
                      <RadioGroup value={answers.homeOwnership} onValueChange={(value) => setAnswers({...answers, homeOwnership: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="yes" id="yes-home" />
                          <Label htmlFor="yes-home" className="cursor-pointer flex-1">Yes, I own a home</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="no" id="no-home" />
                          <Label htmlFor="no-home" className="cursor-pointer flex-1">No, I rent or live with others</Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(4)} 
                          disabled={!answers.homeOwnership}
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
                        How much unsecured debt do you have?
                      </h3>
                      <p className="text-muted-foreground">
                        Unsecured debt includes credit cards, medical bills, personal loans, collections
                      </p>
                      <RadioGroup value={answers.debt} onValueChange={(value) => setAnswers({...answers, debt: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="low" id="low" />
                          <Label htmlFor="low" className="cursor-pointer flex-1">Less than $25,000</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="medium" id="medium" />
                          <Label htmlFor="medium" className="cursor-pointer flex-1">$25,000 - $75,000</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="high" id="high" />
                          <Label htmlFor="high" className="cursor-pointer flex-1">Over $75,000</Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(3)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={() => setStep(5)} 
                          disabled={!answers.debt}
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
                        Are you facing foreclosure or repossession?
                      </h3>
                      <RadioGroup value={answers.foreclosure} onValueChange={(value) => setAnswers({...answers, foreclosure: value})}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="yes" id="yes-foreclosure" />
                          <Label htmlFor="yes-foreclosure" className="cursor-pointer flex-1">
                            Yes, I'm behind on payments or received foreclosure/repo notice
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-accent/5">
                          <RadioGroupItem value="no" id="no-foreclosure" />
                          <Label htmlFor="no-foreclosure" className="cursor-pointer flex-1">
                            No immediate foreclosure/repossession threats
                          </Label>
                        </div>
                      </RadioGroup>
                      <div className="flex gap-4">
                        <Button onClick={() => setStep(4)} variant="outline" className="flex-1">
                          Back
                        </Button>
                        <Button 
                          onClick={handleSubmit} 
                          disabled={!answers.foreclosure}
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
                      <strong>Disclaimer:</strong> This calculator provides general guidance only. Bankruptcy eligibility 
                      depends on many factors including income, expenses, assets, and debt types. Results do not constitute 
                      legal advice. Schedule a free consultation for a complete evaluation of your situation.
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

export default BankruptcyCalculator;
