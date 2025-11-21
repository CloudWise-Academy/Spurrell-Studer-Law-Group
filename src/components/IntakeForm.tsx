import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const IntakeForm: React.FC = () => {
    const [practiceArea, setPracticeArea] = useState<string>("");

    return (
        <form className="space-y-6 bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">Free Case Evaluation</h3>
                <p className="text-slate-500">Tell us about your legal issue. We'll get back to you within 24 hours.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="(423) 555-0123" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="practiceArea">Legal Issue</Label>
                <Select onValueChange={setPracticeArea}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a practice area" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="bankruptcy">Bankruptcy</SelectItem>
                        <SelectItem value="criminal">Criminal Defense</SelectItem>
                        <SelectItem value="family">Family Law</SelectItem>
                        <SelectItem value="personal-injury">Personal Injury</SelectItem>
                        <SelectItem value="estate">Estate Planning</SelectItem>
                        <SelectItem value="disability">Disability</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Conditional Logic: Bankruptcy */}
            {practiceArea === "bankruptcy" && (
                <div className="p-4 bg-slate-50 rounded-lg space-y-3 border border-slate-200 animate-in fade-in slide-in-from-top-2">
                    <Label className="font-semibold text-slate-900">Do you currently own your home?</Label>
                    <RadioGroup defaultValue="no">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="home-yes" />
                            <Label htmlFor="home-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="home-no" />
                            <Label htmlFor="home-no">No</Label>
                        </div>
                    </RadioGroup>
                </div>
            )}

            {/* Conditional Logic: Criminal */}
            {practiceArea === "criminal" && (
                <div className="p-4 bg-slate-50 rounded-lg space-y-3 border border-slate-200 animate-in fade-in slide-in-from-top-2">
                    <Label htmlFor="arrestDate" className="font-semibold text-slate-900">Date of Arrest (if applicable)</Label>
                    <Input id="arrestDate" type="date" />
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="message">Brief Description</Label>
                <Textarea id="message" placeholder="Please describe your situation..." />
            </div>

            <Button type="submit" className="w-full text-lg py-6">
                Get Your Free Consultation
            </Button>
        </form>
    );
};
