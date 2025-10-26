import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Play, Wrench, CheckCircle, Eye, Video, Box, Settings, AlertTriangle, Package } from "lucide-react";

const Unpacking = () => {
  const [selectedDisassemblyType, setSelectedDisassemblyType] = useState<string>("");
  const [selectedEntity, setSelectedEntity] = useState<string>("");

  const disassemblyTypes = [
    { value: "engine", label: "Engine Disassembly" },
    { value: "transmission", label: "Transmission Disassembly" },
    { value: "brakes", label: "Brake System Disassembly" },
    { value: "suspension", label: "Suspension Disassembly" },
    { value: "electrical", label: "Electrical System Disassembly" },
  ];

  const entities = [
    { id: "engine-block", name: "Engine Block", type: "engine", description: "Main engine housing and components" },
    { id: "pistons", name: "Pistons & Rings", type: "engine", description: "Internal combustion components" },
    { id: "transmission-gears", name: "Transmission Gears", type: "transmission", description: "Gearbox components" },
    { id: "brake-calipers", name: "Brake Calipers", type: "brakes", description: "Braking system components" },
    { id: "shock-absorbers", name: "Shock Absorbers", type: "suspension", description: "Suspension damping units" },
    { id: "battery", name: "Battery & Wiring", type: "electrical", description: "Electrical power and connections" },
  ];

  const filteredEntities = selectedDisassemblyType
    ? entities.filter(entity => entity.type === selectedDisassemblyType)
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
                <BreadcrumbPage>Unpacking</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Unpacking & Disassembly Guide</h1>
          <p className="text-muted-foreground">
            Step-by-step instructions for disassembling motorcycle components with safety guidelines and parts organization.
          </p>
        </div>

        {/* Disassembly Type Selector */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Disassembly Type Selector
            </CardTitle>
            <CardDescription>
              Choose the type of disassembly you want to work on
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={selectedDisassemblyType} onValueChange={setSelectedDisassemblyType}>
              <SelectTrigger className="w-full max-w-md">
                <SelectValue placeholder="Select disassembly type" />
              </SelectTrigger>
              <SelectContent>
                {disassemblyTypes.map((type) => (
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
                    Select for Disassembly
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Detailed Disassembly View */}
        {selectedEntity && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Detailed Disassembly View
              </CardTitle>
              <CardDescription>
                Comprehensive disassembly instructions for {entities.find(e => e.id === selectedEntity)?.name}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="preparation" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="preparation">Preparation</TabsTrigger>
                  <TabsTrigger value="disassembly">Disassembly</TabsTrigger>
                  <TabsTrigger value="video">Video Guide</TabsTrigger>
                  <TabsTrigger value="parts">Parts Organization</TabsTrigger>
                  <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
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
                      <div className="flex items-start gap-3 p-4 border rounded-lg">
                        <Package className="h-5 w-5 text-blue-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Parts Organization Setup</h4>
                          <p className="text-sm text-muted-foreground">
                            Prepare containers and labels for organizing disassembled parts.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="disassembly" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Step-by-Step Disassembly</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="min-w-fit">Step 1</Badge>
                        <div>
                          <p className="text-sm">Document the current assembly configuration with photos.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="min-w-fit">Step 2</Badge>
                        <div>
                          <p className="text-sm">Remove external fasteners and note torque specifications.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Badge variant="outline" className="min-w-fit">Step 3</Badge>
                        <div>
                          <p className="text-sm">Carefully separate components and organize parts by type.</p>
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

                <TabsContent value="parts" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Parts Organization</h3>
                    <div className="grid gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Fasteners</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            <Badge variant="outline">Bolts</Badge>
                            <Badge variant="outline">Nuts</Badge>
                            <Badge variant="outline">Washers</Badge>
                            <Badge variant="outline">Screws</Badge>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Components</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            <Badge variant="outline">Housing</Badge>
                            <Badge variant="outline">Seals</Badge>
                            <Badge variant="outline">Bearings</Badge>
                            <Badge variant="outline">Gaskets</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="troubleshooting" className="mt-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Troubleshooting</h3>
                    <div className="grid gap-4">
                      <div className="flex items-start gap-3 p-4 border rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Stuck Fasteners</h4>
                          <p className="text-sm text-muted-foreground">
                            Apply penetrating oil and use appropriate tools. Avoid excessive force.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-4 border rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium">Seized Components</h4>
                          <p className="text-sm text-muted-foreground">
                            Heat application may be necessary. Consult service manual for specific procedures.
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

export default Unpacking;
