import { Calendar, AlertTriangle, Wrench, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const maintenanceSchedules = [
  {
    interval: "Every Ride",
    tasks: [
      "Check tire pressure and condition",
      "Test brakes and clutch operation",
      "Verify all lights function properly",
      "Check for fluid leaks",
      "Ensure chain tension is correct"
    ]
  },
  {
    interval: "Weekly / 500 km",
    tasks: [
      "Clean and lubricate chain",
      "Check brake fluid level",
      "Inspect tire tread depth",
      "Check coolant level",
      "Tighten any loose bolts or fasteners"
    ]
  },
  {
    interval: "Monthly / 1000 km",
    tasks: [
      "Change engine oil and filter",
      "Inspect brake pads for wear",
      "Check battery terminals and charge",
      "Inspect air filter condition",
      "Lubricate cables and pivot points"
    ]
  },
  {
    interval: "Quarterly / 5000 km",
    tasks: [
      "Replace spark plugs",
      "Change coolant",
      "Inspect suspension for leaks",
      "Check valve clearances",
      "Service front and rear brakes thoroughly"
    ]
  },
  {
    interval: "Annually / 10,000 km",
    tasks: [
      "Replace brake fluid",
      "Change fork oil",
      "Replace air filter",
      "Inspect and service wheel bearings",
      "Complete electrical system check",
      "Professional suspension service"
    ]
  }
];

const entityMaintenance = [
  {
    name: "Engine",
    procedures: [
      "Oil change procedure with filter replacement",
      "Valve clearance adjustment",
      "Spark plug inspection and replacement",
      "Air filter cleaning and replacement",
      "Coolant system flush and refill"
    ],
    tools: ["Socket set", "Torque wrench", "Oil filter wrench", "Feeler gauges", "Funnel"],
    warnings: ["Always work on cool engine", "Dispose of oil properly", "Use manufacturer-specified fluids"]
  },
  {
    name: "Braking System",
    procedures: [
      "Brake pad inspection and replacement",
      "Brake fluid replacement and bleeding",
      "Brake disc inspection for wear and warping",
      "Caliper cleaning and piston inspection",
      "Brake line inspection for cracks or leaks"
    ],
    tools: ["Brake bleeder kit", "Torque wrench", "C-clamp", "Clean rags", "Brake cleaner"],
    warnings: ["Never reuse brake fluid", "Avoid contaminating pads", "Test brakes before riding"]
  },
  {
    name: "Transmission",
    procedures: [
      "Transmission oil change",
      "Clutch adjustment and inspection",
      "Shift linkage inspection and lubrication",
      "Drive chain maintenance and adjustment",
      "Sprocket wear inspection"
    ],
    tools: ["Oil drain pan", "Chain tool", "Torque wrench", "Measuring tape", "Lubricant"],
    warnings: ["Use correct transmission fluid", "Check clutch cable free play", "Maintain proper chain tension"]
  },
  {
    name: "Suspension",
    procedures: [
      "Fork oil change and seal inspection",
      "Rear shock service and adjustment",
      "Suspension sag measurement and adjustment",
      "Linkage bearing inspection and greasing",
      "Fork alignment check"
    ],
    tools: ["Fork oil", "Seal driver", "Sag scale", "Grease gun", "Suspension pump"],
    warnings: ["Release air pressure safely", "Use correct oil weight", "Check for leaks after service"]
  },
  {
    name: "Lighting & Electrical",
    procedures: [
      "Battery maintenance and charging",
      "Bulb replacement procedure",
      "Wiring inspection for damage",
      "Fuse inspection and replacement",
      "Connector cleaning and dielectric grease application"
    ],
    tools: ["Multimeter", "Wire strippers", "Electrical tape", "Dielectric grease", "Battery charger"],
    warnings: ["Disconnect battery before work", "Use correct amperage fuses", "Avoid short circuits"]
  }
];

const Maintenance = () => {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Maintenance Guide</h1>
          <p className="text-lg text-muted-foreground">
            Keep your motorcycle in peak condition with regular maintenance
          </p>
        </div>

        <Tabs defaultValue="schedule" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-secondary">
            <TabsTrigger value="schedule">Maintenance Schedule</TabsTrigger>
            <TabsTrigger value="procedures">Entity Procedures</TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="space-y-6">
            <Card className="border-primary/20 shadow-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Calendar className="h-5 w-5" />
                  Regular Maintenance Intervals
                </CardTitle>
                <CardDescription>
                  Follow this schedule to maintain optimal performance and safety
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid gap-6">
              {maintenanceSchedules.map((schedule, idx) => (
                <Card key={idx} className="border-border hover:border-primary/50 transition-all">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-accent" />
                      {schedule.interval}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {schedule.tasks.map((task, taskIdx) => (
                        <li key={taskIdx} className="flex items-start gap-3 text-foreground">
                          <span className="flex-shrink-0 w-2 h-2 rounded-full bg-primary mt-2" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="procedures" className="space-y-6">
            {entityMaintenance.map((entity, idx) => (
              <Card key={idx} className="border-border">
                <CardHeader className="bg-gradient-to-r from-card to-secondary">
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Wrench className="h-5 w-5" />
                    {entity.name} Maintenance
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">Procedures</h3>
                      <ul className="space-y-2">
                        {entity.procedures.map((procedure, procIdx) => (
                          <li key={procIdx} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                            {procedure}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-3">Required Tools</h3>
                        <div className="flex flex-wrap gap-2">
                          {entity.tools.map((tool, toolIdx) => (
                            <span
                              key={toolIdx}
                              className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm border border-primary/30"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                        <h3 className="text-lg font-semibold text-destructive mb-3 flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5" />
                          Safety Warnings
                        </h3>
                        <ul className="space-y-1">
                          {entity.warnings.map((warning, warnIdx) => (
                            <li key={warnIdx} className="text-sm text-foreground">
                              • {warning}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Maintenance;
