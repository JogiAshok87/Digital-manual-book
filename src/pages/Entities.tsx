import { useState } from "react";
import { Cog, Armchair, Lightbulb, CircleDot, Settings, Gauge, Fuel, Zap, Droplet, Wind, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChecklistItem } from "@/components/ChecklistItem";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import engineImg from "@/assets/entities/engine-main.png";
import seatingImg from "@/assets/entities/seating-main.png";
import lightingImg from "@/assets/entities/lighting-main.png";
import brakingImg from "@/assets/entities/braking-main.png";
import transmissionImg from "@/assets/entities/transmission-main.png";
import suspensionImg from "@/assets/entities/suspension-main.png";
import fuelImg from "@/assets/entities/fuel-main.png";
import electricalImg from "@/assets/entities/electrical-main.png";
import coolingImg from "@/assets/entities/cooling-main.png";
import exhaustImg from "@/assets/entities/exhaust-main.png";
import intakeImg from "@/assets/entities/intake-main.png";

const entities = [
  {
    id: "engine",
    name: "Engine Entity",
    icon: Cog,
    image: engineImg,
    description: "The heart of your motorcycle, converting fuel into mechanical power through combustion.",
    assembly: [
      "Clean the engine block and ensure all surfaces are free from debris",
      "Install the crankshaft with proper bearing clearances",
      "Mount the piston assemblies with compression rings properly aligned",
      "Install the cylinder head with new gaskets",
      "Torque all bolts to manufacturer specifications in proper sequence",
      "Connect timing chain and verify timing marks alignment"
    ],
    disassembly: [
      "Drain all fluids (oil, coolant) into appropriate containers",
      "Remove external components (exhaust, carburetors/fuel injection)",
      "Remove cylinder head bolts in reverse torque sequence",
      "Carefully lift cylinder head and inspect for damage",
      "Remove pistons and mark their positions",
      "Extract crankshaft and inspect bearings"
    ],
    dos: [
      "Always use manufacturer-specified torque settings",
      "Replace gaskets and seals during reassembly",
      "Check valve clearances regularly",
      "Use high-quality engine oil as recommended",
      "Allow engine to warm up before riding"
    ],
    donts: [
      "Never over-torque bolts",
      "Don't reuse old gaskets",
      "Avoid running engine without proper lubrication",
      "Don't ignore unusual noises or vibrations",
      "Never skip break-in procedures on rebuilt engines"
    ]
  },
  {
    id: "seating",
    name: "Seating Entity",
    icon: Armchair,
    image: seatingImg,
    description: "Provides rider comfort and support, crucial for long-distance riding and control.",
    assembly: [
      "Clean mounting points on the frame",
      "Install seat mounting brackets if removed",
      "Align seat with mounting points",
      "Insert and tighten mounting bolts",
      "Check seat stability and ensure no movement",
      "Verify that the seat lock mechanism functions properly"
    ],
    disassembly: [
      "Locate the seat lock mechanism (usually under rear seat)",
      "Insert key and turn to unlock",
      "Lift rear of seat while pulling backward",
      "Unhook front mounting points",
      "Remove seat completely from motorcycle"
    ],
    dos: [
      "Regularly inspect seat mounting bolts for tightness",
      "Clean and lubricate seat lock mechanism",
      "Use seat covers in harsh weather conditions",
      "Check foam padding condition periodically",
      "Ensure proper drainage if seat has storage compartment"
    ],
    donts: [
      "Don't force the seat if it doesn't align properly",
      "Avoid sitting on motorcycle with seat improperly secured",
      "Don't ignore worn or damaged seat foam",
      "Never modify seat height without professional guidance",
      "Don't store heavy items in seat compartment beyond capacity"
    ]
  },
  {
    id: "lighting",
    name: "Lighting System Entity",
    icon: Lightbulb,
    image: lightingImg,
    description: "Ensures visibility and safety through headlights, taillights, and turn signals.",
    assembly: [
      "Connect wiring harness to lighting unit",
      "Secure headlight assembly to mounting bracket",
      "Install bulbs with proper wattage ratings",
      "Connect ground wires securely",
      "Test all lights before final assembly",
      "Adjust headlight beam angle for proper road illumination"
    ],
    disassembly: [
      "Disconnect battery negative terminal",
      "Remove headlight trim or housing cover",
      "Unplug wiring connectors",
      "Remove mounting bolts or clips",
      "Carefully extract light assembly",
      "Inspect wiring for damage or corrosion"
    ],
    dos: [
      "Use manufacturer-specified bulb types and wattages",
      "Check all lights before every ride",
      "Keep lenses clean for maximum visibility",
      "Inspect wiring connections regularly",
      "Replace bulbs in pairs for consistent brightness"
    ],
    donts: [
      "Don't install bulbs exceeding specified wattage",
      "Avoid touching halogen bulbs with bare hands",
      "Don't ignore flickering or dim lights",
      "Never bypass fuses with higher amperage",
      "Don't ride with non-functional safety lights"
    ]
  },
  {
    id: "braking",
    name: "Braking System Entity",
    icon: CircleDot,
    image: brakingImg,
    description: "Critical safety system that slows and stops the motorcycle through hydraulic or mechanical force.",
    assembly: [
      "Install brake calipers with new mounting bolts",
      "Insert brake pads with anti-rattle clips",
      "Connect brake lines and ensure no twists",
      "Mount brake disc with proper torque sequence",
      "Bleed hydraulic system to remove air",
      "Test brake lever/pedal feel and firmness"
    ],
    disassembly: [
      "Remove wheel for access to brake components",
      "Disconnect brake line from caliper (cap open line)",
      "Remove caliper mounting bolts",
      "Extract brake pads and retaining pins",
      "Unbolt brake disc if replacement needed",
      "Inspect all components for wear or damage"
    ],
    dos: [
      "Check brake fluid level monthly",
      "Replace brake fluid every two years",
      "Inspect brake pads for minimum thickness",
      "Clean brake components with proper cleaner",
      "Test brakes in safe area after any service"
    ],
    donts: [
      "Never allow brake fluid to contact painted surfaces",
      "Don't mix different types of brake fluid",
      "Avoid contaminating brake pads with oil or grease",
      "Don't ignore spongy brake lever feel",
      "Never ride with worn brake pads or damaged discs"
    ]
  },
  {
    id: "transmission",
    name: "Transmission Entity",
    icon: Settings,
    image: transmissionImg,
    description: "Transfers and modulates engine power to the rear wheel through multiple gear ratios.",
    assembly: [
      "Install transmission shafts with proper alignment",
      "Mount gears in correct sequence on shafts",
      "Install shift forks and selector mechanism",
      "Secure transmission case halves with new gasket",
      "Torque case bolts in star pattern",
      "Fill with manufacturer-specified transmission fluid"
    ],
    disassembly: [
      "Drain transmission fluid completely",
      "Remove engine sprocket cover",
      "Disconnect shift linkage",
      "Remove transmission case bolts in sequence",
      "Carefully separate case halves",
      "Extract shift drum and fork assemblies"
    ],
    dos: [
      "Change transmission fluid at recommended intervals",
      "Use clutch properly to avoid transmission stress",
      "Inspect shift linkage for proper adjustment",
      "Check for metal particles in used fluid",
      "Allow transmission to warm before aggressive shifting"
    ],
    donts: [
      "Don't shift without using clutch (except permitted upshifts)",
      "Avoid forcing gear changes",
      "Don't ignore grinding or difficult shifting",
      "Never overfill transmission fluid",
      "Don't neglect clutch cable/hydraulic maintenance"
    ]
  },
  {
    id: "suspension",
    name: "Suspension Entity",
    icon: Gauge,
    image: suspensionImg,
    description: "Absorbs road irregularities and maintains tire contact for optimal handling and comfort.",
    assembly: [
      "Install fork seals and bushings properly",
      "Fill fork tubes with correct oil weight and volume",
      "Assemble damping components in correct order",
      "Install fork springs with proper preload",
      "Secure fork caps with proper torque",
      "Mount forks in triple clamps at specified height"
    ],
    disassembly: [
      "Loosen fork cap bolts before removing forks",
      "Remove front wheel and fender",
      "Loosen triple clamp pinch bolts",
      "Slide forks out of triple clamps",
      "Remove fork caps and drain oil",
      "Disassemble internal components carefully"
    ],
    dos: [
      "Change fork oil at recommended intervals",
      "Inspect fork seals for leaks regularly",
      "Check suspension sag and adjust preload",
      "Clean fork tubes and stanchions frequently",
      "Service rear shock according to schedule"
    ],
    donts: [
      "Don't ignore leaking fork seals",
      "Avoid using incorrect fork oil weight",
      "Don't exceed maximum suspension travel",
      "Never ignore unusual suspension noises",
      "Don't attempt complex suspension mods without expertise"
    ]
  },
  {
    id: "fuel",
    name: "Fuel System Entity",
    icon: Fuel,
    image: fuelImg,
    description: "Stores and delivers fuel to the engine through carburetor or fuel injection system.",
    assembly: [
      "Clean fuel tank interior and check for rust or debris",
      "Install fuel petcock with new gasket",
      "Connect fuel lines with proper clamps",
      "Mount carburetor or fuel injectors securely",
      "Install fuel filter in correct flow direction",
      "Check all connections for leaks before starting"
    ],
    disassembly: [
      "Turn fuel petcock to OFF position",
      "Disconnect fuel lines and drain fuel safely",
      "Remove tank mounting bolts",
      "Disconnect fuel gauge sender if equipped",
      "Carefully lift tank clear of frame",
      "Cap all fuel lines to prevent spills"
    ],
    dos: [
      "Use fresh, high-quality fuel",
      "Replace fuel filter at recommended intervals",
      "Clean carburetor jets regularly",
      "Inspect fuel lines for cracks or deterioration",
      "Add fuel stabilizer for long-term storage"
    ],
    donts: [
      "Don't work on fuel system near open flames",
      "Avoid using ethanol fuel if not recommended",
      "Don't ignore fuel leaks",
      "Never overfill fuel tank",
      "Don't mix different fuel grades"
    ]
  },
  {
    id: "electrical",
    name: "Electrical System Entity",
    icon: Zap,
    image: electricalImg,
    description: "Powers all electrical components including ignition, charging, and accessories.",
    assembly: [
      "Install battery with correct polarity (positive first)",
      "Connect main wiring harness to components",
      "Mount alternator/stator and secure wiring",
      "Install voltage regulator/rectifier",
      "Connect ignition coils and spark plug wires",
      "Verify all ground connections are clean and tight"
    ],
    disassembly: [
      "Disconnect battery negative terminal first",
      "Label all wire connections before disconnecting",
      "Remove fuse box cover and note fuse positions",
      "Disconnect main connectors from key components",
      "Remove starter motor connections",
      "Extract wiring harness carefully to avoid damage"
    ],
    dos: [
      "Check battery voltage and charge regularly",
      "Inspect wiring for wear or exposed copper",
      "Clean battery terminals monthly",
      "Test charging system output periodically",
      "Protect exposed connectors from moisture"
    ],
    donts: [
      "Never reverse battery polarity",
      "Don't disconnect battery while engine is running",
      "Avoid pinching or routing wires near hot components",
      "Don't bypass electrical safety features",
      "Never jump-start with incorrect voltage"
    ]
  },
  {
    id: "cooling",
    name: "Cooling System Entity",
    icon: Droplet,
    image: coolingImg,
    description: "Regulates engine temperature through liquid coolant or air flow to prevent overheating.",
    assembly: [
      "Install radiator with new mounting hardware",
      "Connect coolant hoses with proper clamps",
      "Mount cooling fan and verify electrical connection",
      "Install thermostat with correct temperature rating",
      "Fill system with manufacturer-specified coolant mix",
      "Bleed air from system completely"
    ],
    disassembly: [
      "Allow engine to cool completely before starting",
      "Drain coolant into suitable container",
      "Disconnect radiator hoses from engine",
      "Remove fan shroud and cooling fan",
      "Unbolt radiator mounting brackets",
      "Carefully remove radiator assembly"
    ],
    dos: [
      "Check coolant level when engine is cold",
      "Flush cooling system per maintenance schedule",
      "Inspect hoses for cracks or soft spots",
      "Use distilled water for coolant mixture",
      "Monitor engine temperature gauge regularly"
    ],
    donts: [
      "Don't open radiator cap when engine is hot",
      "Avoid mixing different coolant types",
      "Don't ignore coolant leaks",
      "Never run engine without proper coolant level",
      "Don't use plain water in freezing conditions"
    ]
  },
  {
    id: "exhaust",
    name: "Exhaust System Entity",
    icon: Wind,
    image: exhaustImg,
    description: "Channels combustion gases away from engine while reducing noise and emissions.",
    assembly: [
      "Clean exhaust port surfaces on cylinder head",
      "Install new exhaust gaskets",
      "Mount exhaust headers and hand-tighten all bolts",
      "Attach muffler/silencer to headers",
      "Torque all mounting hardware in sequence",
      "Check for proper clearance from body parts"
    ],
    disassembly: [
      "Allow exhaust system to cool completely",
      "Spray penetrating oil on mounting bolts",
      "Remove muffler mounting bolts first",
      "Unbolt header pipe from cylinder head",
      "Carefully remove exhaust assembly",
      "Inspect gaskets and mounting hardware"
    ],
    dos: [
      "Inspect exhaust for cracks or holes regularly",
      "Tighten header bolts when cold after first few rides",
      "Check heat shield mounting and condition",
      "Use high-temperature anti-seize on threads",
      "Ensure proper ground clearance"
    ],
    donts: [
      "Don't touch exhaust system when hot",
      "Avoid over-tightening exhaust bolts",
      "Don't ignore exhaust leaks",
      "Never modify exhaust without considering emissions laws",
      "Don't park near flammable materials with hot exhaust"
    ]
  },
  {
    id: "intake",
    name: "Air Intake & Filtration Entity",
    icon: Filter,
    image: intakeImg,
    description: "Supplies clean, measured air to the engine for proper combustion and performance.",
    assembly: [
      "Install clean air filter element",
      "Secure airbox cover with all clips/screws",
      "Connect intake tubes to throttle body/carburetor",
      "Ensure all intake boots are properly seated",
      "Check for air leaks with throttle body cleaner spray",
      "Verify crankcase breather connections"
    ],
    disassembly: [
      "Remove airbox cover fasteners",
      "Lift out air filter element",
      "Disconnect intake ducts from airbox",
      "Unbolt airbox mounting brackets",
      "Remove complete airbox assembly",
      "Inspect intake manifold boots for cracks"
    ],
    dos: [
      "Replace or clean air filter regularly",
      "Inspect intake boots for cracks or leaks",
      "Use proper air filter oil on foam filters",
      "Check air filter box drain for water/debris",
      "Ensure airbox seals properly to prevent dirt entry"
    ],
    donts: [
      "Don't run engine without air filter",
      "Avoid over-oiling foam air filters",
      "Don't ignore intake air leaks",
      "Never use compressed air on paper filters",
      "Don't modify intake without proper tuning"
    ]
  }
];

const Entities = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEntities = entities.filter(entity =>
    entity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entity.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Motorcycle Entities</h1>
          <p className="text-lg text-muted-foreground mb-6">
            Explore detailed information about major motorcycle components
          </p>
          
          <input
            type="text"
            placeholder="Search entities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-4 py-2 rounded-lg bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {filteredEntities.map((entity) => {
            const Icon = entity.icon;
            return (
              <AccordionItem
                key={entity.id}
                value={entity.id}
                className="border border-border rounded-lg bg-card overflow-hidden"
              >
                <AccordionTrigger className="px-6 hover:no-underline hover:bg-secondary/50 transition-colors">
                  <div className="flex items-center gap-4 text-left">
                    <div className="p-3 rounded-lg bg-primary/20 border border-primary/30">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{entity.name}</h3>
                      <p className="text-sm text-muted-foreground">{entity.description}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  {/* Entity Hero Image */}
                  <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden mb-6 mt-4 shadow-lg">
                    <img
                      src={entity.image}
                      alt={entity.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h4 className="text-2xl font-bold text-foreground drop-shadow-lg">{entity.name}</h4>
                    </div>
                  </div>

                  <Tabs defaultValue="assembly" className="mt-4">
                    <TabsList className="grid w-full grid-cols-5 bg-secondary">
                      <TabsTrigger value="assembly">Assembly</TabsTrigger>
                      <TabsTrigger value="disassembly">Disassembly</TabsTrigger>
                      <TabsTrigger value="description">Description</TabsTrigger>
                      <TabsTrigger value="dos">Do's</TabsTrigger>
                      <TabsTrigger value="donts">Don'ts</TabsTrigger>
                    </TabsList>

                    <TabsContent value="assembly" className="mt-4">
                      <Card className="border-primary/20">
                        <CardHeader>
                          <CardTitle className="text-primary">Assembly Instructions</CardTitle>
                          <CardDescription>Follow these steps carefully for proper assembly</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ol className="space-y-3">
                            {entity.assembly.map((step, idx) => (
                              <li key={idx} className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-semibold">
                                  {idx + 1}
                                </span>
                                <span className="text-foreground">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="disassembly" className="mt-4">
                      <Card className="border-accent/20">
                        <CardHeader>
                          <CardTitle className="text-accent">Disassembly Instructions</CardTitle>
                          <CardDescription>Follow these steps for safe disassembly</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ol className="space-y-3">
                            {entity.disassembly.map((step, idx) => (
                              <li key={idx} className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm font-semibold">
                                  {idx + 1}
                                </span>
                                <span className="text-foreground">{step}</span>
                              </li>
                            ))}
                          </ol>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="description" className="mt-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Technical Overview</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                              <p className="text-foreground">{entity.description}</p>
                            </div>
                            <div className="flex-shrink-0">
                              <img
                                src={entity.image}
                                alt={`${entity.name} illustration`}
                                className="w-full max-w-sm h-auto rounded-lg border border-border"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="dos" className="mt-4">
                      <Card className="border-success/20">
                        <CardHeader>
                          <CardTitle className="text-success">Best Practices</CardTitle>
                          <CardDescription>Follow these recommendations for optimal results</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {entity.dos.map((item, idx) => (
                            <ChecklistItem key={idx} text={item} type="do" />
                          ))}
                        </CardContent>
                      </Card>
                    </TabsContent>

                    <TabsContent value="donts" className="mt-4">
                      <Card className="border-destructive/20">
                        <CardHeader>
                          <CardTitle className="text-destructive">Things to Avoid</CardTitle>
                          <CardDescription>Important warnings and precautions</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {entity.donts.map((item, idx) => (
                            <ChecklistItem key={idx} text={item} type="dont" />
                          ))}
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>

        {filteredEntities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No entities found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Entities;
