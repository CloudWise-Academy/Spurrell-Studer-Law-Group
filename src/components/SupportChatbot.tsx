import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant" | "form";
  content: string;
}

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const SupportChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [contactForm, setContactForm] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm here to help you navigate our website and answer questions about Spurrell & Studer Law Group. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleTalkToPerson = () => {
    const formMessage: Message = {
      role: "form",
      content: "contact_form",
    };
    setMessages((prev) => [...prev, formMessage]);
  };

  const handleSubmitContact = async () => {
    if (!contactForm.name || !contactForm.email || !contactForm.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Save to database
      const { error } = await supabase
        .from('contact_submissions')
        .insert({
          name: contactForm.name,
          email: contactForm.email,
          phone: contactForm.phone,
          message: contactForm.message || null,
        });

      if (error) throw error;

      // Remove the form message and add confirmation
      setMessages((prev) => prev.filter(msg => msg.role !== "form"));

      const confirmationMessage: Message = {
        role: "assistant",
        content: `Thank you, ${contactForm.name}! I've received your information. Someone from our team will reach out to you at ${contactForm.email} or ${contactForm.phone} soon${contactForm.message ? " regarding: " + contactForm.message : ""}. Is there anything else I can help you with?`,
      };
      setMessages((prev) => [...prev, confirmationMessage]);

      toast({
        title: "Contact Request Submitted",
        description: "Our team will reach out to you shortly.",
      });

      // Reset form
      setContactForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSendMessage = async (conversationMessages: Message[]) => {
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("support-chat", {
        body: { messages: conversationMessages },
      });

      if (error) throw error;

      const choice = data.choices?.[0];

      if (choice?.message?.content) {
        const assistantMessage: Message = {
          role: "assistant",
          content: choice.message.content,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    handleSendMessage([...messages, userMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
        size="icon"
        style={{ backgroundColor: '#d4c5b9', color: '#1a5f7a' }}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-background border rounded-lg shadow-2xl flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b rounded-t-lg" style={{ backgroundColor: '#d4c5b9', color: '#1a5f7a' }}>
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          <h3 className="font-semibold">Support Chat</h3>
        </div>
        <Button
          onClick={() => setIsOpen(false)}
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          style={{ color: '#1a5f7a' }}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={index}>
            {message.role === "form" ? (
              <div className="bg-background border rounded-lg p-4 shadow-sm">
                <h4 className="font-semibold text-sm mb-3">Contact Our Team</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="name" className="text-xs">Name *</Label>
                    <Input
                      id="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="h-9"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-xs">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="your@email.com"
                      className="h-9"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="phone" className="text-xs">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="(123) 456-7890"
                      className="h-9"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="message" className="text-xs">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="What type of legal matter do you need help with?"
                      rows={2}
                      className="text-sm"
                    />
                  </div>
                  <Button onClick={handleSubmitContact} className="w-full h-9" style={{ backgroundColor: '#d4c5b9', color: '#1a5f7a' }}>
                    Submit
                  </Button>
                </div>
              </div>
            ) : (
              <div
                className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"
                  }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${message.role === "user"
                    ? ""
                    : "bg-muted text-foreground"
                    }`}
                  style={message.role === "user" ? { backgroundColor: '#d4c5b9', color: '#1a5f7a' } : {}}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
                {message.role === "assistant" && (
                  <button
                    onClick={handleTalkToPerson}
                    className="text-xs hover:underline transition-colors mt-1 ml-2"
                    style={{ color: '#2d8a9e' }}
                  >
                    Talk to a person →
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted text-foreground rounded-lg p-3">
              <Loader2 className="h-4 w-4 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            size="icon"
            style={{ backgroundColor: '#d4c5b9', color: '#1a5f7a' }}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
