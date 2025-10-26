import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Search,
  HelpCircle,
  Wrench,
  AlertTriangle,
  Shield,
  Package,
  Settings,
  ThumbsUp,
  ThumbsDown,
  Copy,
  ExternalLink,
  MessageSquare,
  Plus,
  Eye,
  Clock,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
  isNew?: boolean;
  views?: number;
  helpful?: number;
  relatedFAQs?: string[];
  jumpToSection?: {
    title: string;
    url: string;
  };
}

const faqData: FAQ[] = [
  // General Questions
  {
    id: "general-1",
    category: "General Questions",
    question: "How often should I service my motorcycle?",
    answer: "Regular servicing is crucial for maintaining your motorcycle's performance and longevity. Generally, you should service your motorcycle every 4,000-7,600 miles (6,400-12,000 km) or every 6-12 months, whichever comes first. However, always refer to your motorcycle's owner manual for specific intervals as they can vary by model and riding conditions.",
    isNew: true,
    views: 245,
    helpful: 89,
    relatedFAQs: ["general-2", "maintenance-1"],
    jumpToSection: {
      title: "Maintenance Schedule",
      url: "/maintenance",
    },
  },
  {
    id: "general-2",
    category: "General Questions",
    question: "What tools do I need for basic maintenance?",
    answer: "For basic motorcycle maintenance, you'll need: metric socket set (6mm-19mm), combination wrenches, screwdrivers (flat and Phillips), pliers, torque wrench, tire pressure gauge, oil filter wrench, chain tool, and basic hand tools. Always use quality tools to avoid damaging fasteners.",
    views: 189,
    helpful: 76,
    relatedFAQs: ["general-1", "parts-1"],
    jumpToSection: {
      title: "Parts & Tools",
      url: "/entities",
    },
  },
  {
    id: "general-3",
    category: "General Questions",
    question: "Can I use automotive oil in my motorcycle?",
    answer: "No, you should never use automotive oil in your motorcycle. Motorcycle engines require oils specifically formulated for their high RPM operation, wet clutch systems, and different cooling requirements. Using the wrong oil can damage your engine and void warranties.",
    views: 156,
    helpful: 92,
    relatedFAQs: ["maintenance-3"],
  },

  // Assembly/Disassembly
  {
    id: "assembly-1",
    category: "Assembly/Disassembly",
    question: "What's the torque specification for engine bolts?",
    answer: "Torque specifications vary by bolt size and location. Always consult your service manual for exact specifications. Common ranges: M6 bolts (8-10 ft-lbs), M8 bolts (15-20 ft-lbs), M10 bolts (30-40 ft-lbs). Using a torque wrench is essential to prevent damage.",
    views: 134,
    helpful: 67,
    relatedFAQs: ["assembly-2"],
    jumpToSection: {
      title: "Torque Specifications",
      url: "/torque-specs",
    },
  },
  {
    id: "assembly-2",
    category: "Assembly/Disassembly",
    question: "How do I know if I'm assembling parts in the right order?",
    answer: "Always follow the reverse order of disassembly. Mark parts with tape or markers during disassembly. Consult your service manual diagrams. Pay attention to alignment marks, dowel pins, and gasket orientations. When in doubt, take photos during disassembly.",
    views: 98,
    helpful: 54,
    relatedFAQs: ["assembly-1", "assembly-3"],
  },
  {
    id: "assembly-3",
    category: "Assembly/Disassembly",
    question: "What should I do with old gaskets and seals?",
    answer: "Always replace gaskets and seals during reassembly, even if they appear undamaged. Old gaskets can fail and cause leaks. Clean mating surfaces thoroughly before installing new gaskets. Apply appropriate sealant if specified in the manual.",
    views: 87,
    helpful: 43,
    relatedFAQs: ["assembly-2"],
  },

  // Maintenance
  {
    id: "maintenance-1",
    category: "Maintenance",
    question: "How do I check my chain tension?",
    answer: "With the motorcycle on a stand, measure chain slack midway between sprockets. Press down on the chain - it should move about 1-1.5 inches (25-40mm) vertically. Adjust both sides equally. Check alignment and lubricate regularly.",
    views: 201,
    helpful: 88,
    relatedFAQs: ["maintenance-2"],
  },
  {
    id: "maintenance-2",
    category: "Maintenance",
    question: "When should I replace my brake pads?",
    answer: "Replace brake pads when the friction material is worn to 2-3mm thickness or when you hear squealing. Check pads during regular maintenance. Never ride with worn pads as it can damage rotors and compromise safety.",
    views: 178,
    helpful: 81,
    relatedFAQs: ["maintenance-1", "safety-1"],
  },
  {
    id: "maintenance-3",
    category: "Maintenance",
    question: "What type of coolant should I use?",
    answer: "Use only motorcycle-specific coolant or ethylene glycol-based coolant designed for aluminum engines. Never use automotive coolant as it may contain silicates that can damage motorcycle cooling systems. Follow the 50/50 mix ratio.",
    views: 145,
    helpful: 69,
    relatedFAQs: ["general-3"],
  },

  // Troubleshooting
  {
    id: "troubleshooting-1",
    category: "Troubleshooting",
    question: "My motorcycle won't start, what should I check first?",
    answer: "Check: 1) Battery voltage (should be 12.6V+), 2) Kill switch position, 3) Fuel level and petcock, 4) Spark at plugs, 5) Compression. Most starting issues are electrical or fuel-related. Use a multimeter for diagnostics.",
    views: 267,
    helpful: 95,
    relatedFAQs: ["troubleshooting-2"],
  },
  {
    id: "troubleshooting-2",
    category: "Troubleshooting",
    question: "Why is my engine overheating?",
    answer: "Common causes: low coolant level, clogged radiator, faulty thermostat, air in cooling system, or riding in stop-and-go traffic. Check coolant level, radiator fins for debris, and cooling fan operation. Never remove radiator cap when hot.",
    views: 189,
    helpful: 76,
    relatedFAQs: ["troubleshooting-1", "maintenance-3"],
  },
  {
    id: "troubleshooting-3",
    category: "Troubleshooting",
    question: "What causes unusual vibrations?",
    answer: "Vibrations can be caused by: unbalanced tires/wheels, loose components, worn engine mounts, chain issues, or brake problems. Check tire balance, tighten fasteners, inspect mounts. Use wheel balancer for precision work.",
    views: 156,
    helpful: 62,
    relatedFAQs: ["maintenance-1"],
  },

  // Safety
  {
    id: "safety-1",
    category: "Safety",
    question: "What safety equipment should I wear?",
    answer: "Always wear: DOT-approved helmet, eye protection, gloves, jacket/pants, boots, and bright clothing for visibility. Use proper riding gear even for short rides. Ensure all equipment fits properly and is in good condition.",
    views: 223,
    helpful: 91,
    relatedFAQs: ["safety-2"],
  },
  {
    id: "safety-2",
    category: "Safety",
    question: "How do I properly lift a motorcycle?",
    answer: "Use proper lifting techniques: stand with feet shoulder-width apart, bend at knees not waist, lift with legs. Use a motorcycle jack for heavy lifting. Never lift by handlebars or fenders. Get help for heavy motorcycles.",
    views: 134,
    helpful: 58,
    relatedFAQs: ["safety-1"],
  },

  // Parts & Tools
  {
    id: "parts-1",
    category: "Parts & Tools",
    question: "How do I choose the right replacement parts?",
    answer: "Always use OEM or high-quality aftermarket parts that meet OEM specifications. Check part numbers, materials, and compatibility. Buy from reputable dealers. Keep records of all parts replaced for warranty purposes.",
    views: 112,
    helpful: 49,
    relatedFAQs: ["parts-2"],
  },
  {
    id: "parts-2",
    category: "Parts & Tools",
    question: "What tools are essential for home mechanics?",
    answer: "Essential tools: socket set (metric), wrenches, screwdrivers, pliers, torque wrench, multimeter, tire levers, chain tool, oil filter wrench, stand, and basic diagnostic tools. Invest in quality tools that will last.",
    views: 98,
    helpful: 44,
    relatedFAQs: ["general-2", "parts-1"],
  },

  // Technical Specifications
  {
    id: "specs-1",
    category: "Technical Specifications",
    question: "What are the recommended tire pressures?",
    answer: "Tire pressures vary by model but typically range from 32-42 PSI (2.2-2.9 bar). Check your owner's manual for exact specifications. Always check pressures when tires are cold. Maintain proper pressure for safety and performance.",
    views: 167,
    helpful: 73,
    relatedFAQs: ["specs-2"],
  },
  {
    id: "specs-2",
    category: "Technical Specifications",
    question: "What's the correct oil capacity for my motorcycle?",
    answer: "Oil capacity varies by model: typically 3-4 quarts (2.8-3.8 liters) including filter. Always check your manual for exact specifications. Use the dipstick or sight glass to verify level. Change oil and filter regularly.",
    views: 145,
    helpful: 66,
    relatedFAQs: ["maintenance-3"],
  },
];

const categoryIcons = {
  "General Questions": HelpCircle,
  "Assembly/Disassembly": Wrench,
  "Maintenance": Settings,
  "Troubleshooting": AlertTriangle,
  "Safety": Shield,
  "Parts & Tools": Package,
  "Technical Specifications": Settings,
};

const FAQs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  const categories = useMemo(() => {
    const cats = Array.from(new Set(faqData.map(faq => faq.category)));
    return cats.sort();
  }, []);

  const filteredFAQs = useMemo(() => {
    return faqData.filter(faq => {
      const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    faqData.forEach(faq => {
      counts[faq.category] = (counts[faq.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleHelpfulVote = (faqId: string, isHelpful: boolean) => {
    setHelpfulVotes(prev => ({ ...prev, [faqId]: isHelpful }));
    toast({
      title: "Thank you for your feedback!",
      description: "Your input helps us improve our FAQ content.",
    });
  };

  const copyFAQLink = (faqId: string) => {
    const url = `${window.location.origin}/faqs#${faqId}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Link copied!",
      description: "FAQ link has been copied to your clipboard.",
    });
  };

  const getRelatedFAQs = (relatedIds: string[]) => {
    return faqData.filter(faq => relatedIds.includes(faq.id));
  };

  const mostViewedFAQs = useMemo(() => {
    return [...faqData].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);
  }, []);

  const recentFAQs = useMemo(() => {
    return faqData.filter(faq => faq.isNew).slice(0, 3);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h1>
        <p className="text-lg text-muted-foreground">
          Find answers to common motorcycle maintenance and repair questions
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search FAQs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-4">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons];
                return (
                  <SelectItem key={category} value={category}>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {category} ({categoryCounts[category]})
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Category Filter */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setSelectedCategory("all")}
              >
                All Categories
              </Button>
              {categories.map(category => {
                const Icon = categoryIcons[category as keyof typeof categoryIcons];
                return (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setSelectedCategory(category)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {category}
                    <Badge variant="secondary" className="ml-auto">
                      {categoryCounts[category]}
                    </Badge>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          {/* Most Viewed */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Most Viewed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {mostViewedFAQs.map(faq => (
                <div key={faq.id} className="text-sm">
                  <p className="font-medium line-clamp-2">{faq.question}</p>
                  <p className="text-muted-foreground">{faq.views} views</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Updates */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Updates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentFAQs.map(faq => (
                <div key={faq.id} className="text-sm">
                  <p className="font-medium line-clamp-2">{faq.question}</p>
                  <Badge variant="outline" className="text-xs">New</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Accordion type="single" collapsible className="space-y-2">
            {filteredFAQs.map((faq, index) => {
              const Icon = categoryIcons[faq.category as keyof typeof categoryIcons];
              const relatedFAQs = faq.relatedFAQs ? getRelatedFAQs(faq.relatedFAQs) : [];

              return (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className={`border rounded-lg ${
                    index % 2 === 0 ? 'bg-background' : 'bg-muted/30'
                  }`}
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline data-[state=open]:border-l-4 data-[state=open]:border-l-primary">
                    <div className="flex items-center gap-3 text-left">
                      <Icon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{faq.question}</span>
                          {faq.isNew && <Badge variant="outline">New</Badge>}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{faq.category}</span>
                          {faq.views && <span>{faq.views} views</span>}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="pt-2 space-y-4">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>

                      {/* Jump to Section */}
                      {faq.jumpToSection && (
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          <Link
                            to={faq.jumpToSection.url}
                            className="text-primary hover:underline"
                          >
                            Jump to: {faq.jumpToSection.title}
                          </Link>
                        </div>
                      )}

                      {/* Was this helpful */}
                      <div className="flex items-center gap-4 pt-4 border-t">
                        <span className="text-sm font-medium">Was this helpful?</span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant={helpfulVotes[faq.id] === true ? "default" : "outline"}
                            onClick={() => handleHelpfulVote(faq.id, true)}
                          >
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            Yes
                          </Button>
                          <Button
                            size="sm"
                            variant={helpfulVotes[faq.id] === false ? "default" : "outline"}
                            onClick={() => handleHelpfulVote(faq.id, false)}
                          >
                            <ThumbsDown className="h-4 w-4 mr-1" />
                            No
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyFAQLink(faq.id)}
                        >
                          <Copy className="h-4 w-4 mr-1" />
                          Copy Link
                        </Button>
                      </div>

                      {/* Related FAQs */}
                      {relatedFAQs.length > 0 && (
                        <div className="pt-4 border-t">
                          <h4 className="font-medium mb-2">Related Questions:</h4>
                          <div className="space-y-1">
                            {relatedFAQs.map(related => (
                              <button
                                key={related.id}
                                className="text-sm text-primary hover:underline text-left block"
                                onClick={() => document.getElementById(`faq-${related.id}`)?.scrollIntoView()}
                              >
                                {related.question}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No FAQs found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </div>
          )}

          {/* Can't find your answer */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Can't find your answer?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                If you can't find the answer you're looking for, feel free to contact our support team or submit a new question.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Question</label>
                  <Textarea placeholder="Describe your question..." />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contact Email (optional)</label>
                  <Input type="email" placeholder="your@email.com" />
                </div>
              </div>
              <Button className="w-full md:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Submit Question
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
