import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Play, Wrench, CheckCircle, Eye, Video, Box, Settings, AlertTriangle } from "lucide-react";

const Packing = () => {
  const [selectedAssemblyType, setSelectedAssemblyType] = useState<string>("");
  const [selectedEntity, setSelectedEntity] = useState<string>("");

  const assemblyTypes = [
    { value: "engine", label: "Engine Assembly" },
    { value: "transmission", label: "Transmission Assembly" },
    { value: "brakes", label: "Brake System Assembly" },
    { value: "suspension", label: "Suspension Assembly" },
    { value: "electrical", label: "Electrical System Assembly" },
  ];

  const entities = [
    { id: "engine-block", name: "Engine Block", type: "engine", description: "Main engine housing and components" },
    { id: "pistons", name: "Pistons & Rings", type: "engine", description: "Internal combustion components" },
    { id: "transmission-gears", name: "Transmission Gears", type: "transmission", description: "Gearbox components" },
    { id: "brake-calipers", name: "Brake Calipers", type: "brakes", description: "Braking system components" },
    { id: "shock-absorbers", name: "Shock Absorbers", type: "suspension", description: "Suspension damping units" },
    { id: "battery", name: "Battery & Wiring", type: "electrical", description: "Electrical power and connections" },
  ];

  const filteredEntities = selectedAssemblyType
    ? entities.filter(entity => entity.type === selectedAssemblyType)
    : entities;

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header with Breadcrumbs */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-6 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Overview</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Packing</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Packing & Assembly Guide</h1>
          <p className="text-muted-foreground">
            Step-by-step instructions for assembling motorcycle components with safety guidelines and quality checks.
          </p>
        </div>

        {/* Assembly Type Selector */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Assembly Type Selector
            </CardTitle>
            <CardDescription>
              Choose the type of assembly you want to work on
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={selectedAssemblyType} onValueChange={setSelectedAssemblyType}>
              <SelectTrigger className="w-full max-w-md">
                <SelectValue placeholder="Select assembly type" />
              </SelectTrigger>
              <SelectContent>
                {assemblyTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Entity Selection Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Entity Selection</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEntities.map((entity) => (
              <Card
                key={entity.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedEntity === entity.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedEntity(entity.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{entity.name}</CardTitle>
                    <Badge variant="secondary">{entity.type}</Badge>
                  </div>
                  <CardDescription>{entity.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant={selectedEntity === entity.id ? "default" : "outline"}
                    className="w-full"
                  >
                    Select for Assembly
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Detailed Assembly View */}
        {selectedEntity && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Detailed Assembly View
              </CardTitle>
              <CardDescription>
                Comprehensive assembly instructions for {entities.find(e => e.id === selectedEntity)?.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="preparation" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="preparation">Preparation</TabsTrigger>
                  <TabsTrigger value="assembly">Assembly</TabsTrigger>
                  <TabsTrigger value="video">Video Guide</TabsTrigger>
                  <TabsTrigger value="3d">3D View</TabsTrigger>
                  <TabsTrigger value="quality">Quality Check</TabsTrigger>
                </TabsList>

                <TabsContent value="preparation" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Preparation Steps</h3>
                    <div className="grid gap-4">
                      <div className="flex items-start gap-3 p-4 border rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Gather Required Tools</h4>
                          <p className="text-sm text-muted-foreground">
                            Ensure you have all necessary tools: wrenches, screwdrivers, torque wrench, etc.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 border rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Safety Precautions</h4>
                          <p className="text-sm text-muted-foreground">
                            Wear protective gear and work in a well-ventilated area.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="assembly" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Step-by-Step Assembly</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="min-w-fit">Step 1</Badge>
                        <div>
                          <p className="text-sm">Prepare the workspace and lay out all components.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="min-w-fit">Step 2</Badge>
                        <div>
                          <p className="text-sm">Install the main housing following the alignment marks.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="min-w-fit">Step 3</Badge>
                        <div>
                          <p className="text-sm">Secure all fasteners to specified torque values.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="video" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Video Guide</h3>
                    <Card>
                      <CardContent className="p-0">
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <Video className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-muted-foreground">Video tutorial will be embedded here</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="3d" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">3D Interactive View</h3>
                    <Card>
                      <CardContent className="p-6">
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <Eye className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-muted-foreground">3D model viewer will be embedded here</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="quality" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Quality Check</h3>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-3 p-4 border rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <div>
                          <h4 className="font-medium">Torque Verification</h4>
                          <p className="text-sm text-muted-foreground">
                            All fasteners torqued to specification.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 border rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <div>
                          <h4 className="font-medium">Alignment Check</h4>
                          <p className="text-sm text-muted-foreground">
                            Components properly aligned and seated.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Packing;
