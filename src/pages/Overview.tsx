import { Play } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import heroImage from "@/assets/motorcycle-hero.jpg";
import image1 from "@/assets/image1.png";
import image2 from "@/assets/image2.png";
import image3 from "@/assets/image3.png";

const Overview = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <Carousel className="w-full h-full">
          <CarouselContent>
            <CarouselItem>
              <img
                src={heroImage}
                alt="Modern motorcycle in workshop"
                className="w-full h-[400px] object-cover"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src={image1}
                alt="Motorcycle image 1"
                className="w-full h-[400px] object-cover"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src={image2}
                alt="Motorcycle image 2"
                className="w-full h-[400px] object-cover"
              />
            </CarouselItem>
            <CarouselItem>
              <img
                src={image3}
                alt="Motorcycle image 3"
                className="w-full h-[400px] object-cover"
              />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Motorcycle Digital Manual
            </h1>
            <p className="text-xl text-muted-foreground">
              Your comprehensive guide to motorcycle maintenance and repair
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Video Section */}
        <Card className="mb-12 overflow-hidden border-primary/20 shadow-glow">
          <CardHeader className="bg-gradient-primary">
            <CardTitle className="flex items-center gap-2 text-primary-foreground">
              <Play className="h-5 w-5" />
              Introduction to Motorcycle Basics
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Watch this comprehensive overview of motorcycle components and systems
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="aspect-video bg-muted">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/AwiEHtP0LcI"
                title="Motorcycle Basics"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Description Section */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-border hover:border-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="text-primary">About This Manual</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                This digital manual provides comprehensive information about motorcycle 
                components, maintenance procedures, and best practices. Whether you're a 
                seasoned mechanic or a motorcycle enthusiast, this guide will help you 
                understand and maintain your motorcycle effectively.
              </p>
              <p>
                Navigate through different sections using the sidebar to explore detailed 
                information about various motorcycle entities, maintenance schedules, and 
                step-by-step procedures.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:border-primary/50 transition-all">
            <CardHeader>
              <CardTitle className="text-accent">Safety First</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Always prioritize safety when working on your motorcycle. Use proper tools, 
                wear protective equipment, and follow manufacturer guidelines. If you're 
                unsure about any procedure, consult a professional mechanic.
              </p>
              <p>
                This manual includes detailed do's and don'ts for each component to help 
                you avoid common mistakes and ensure safe, effective maintenance practices.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border hover:border-primary/50 transition-all md:col-span-2">
            <CardHeader>
              <CardTitle className="text-primary">Quick Navigation Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-secondary border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Entities</h3>
                  <p className="text-sm text-muted-foreground">
                    Explore detailed information about major motorcycle components including 
                    engine, transmission, braking system, and more.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Maintenance</h3>
                  <p className="text-sm text-muted-foreground">
                    Access maintenance schedules, procedures, and troubleshooting guides 
                    for keeping your motorcycle in top condition.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Assembly Guides</h3>
                  <p className="text-sm text-muted-foreground">
                    Step-by-step assembly and disassembly instructions for each major 
                    component with safety warnings and best practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Overview;
