import { useState } from "react";
import { Wrench, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface TorqueSpec {
  component: string;
  fastener: string;
  torque: string;
  unit: string;
  notes?: string;
  category: string;
}

const torqueSpecs: TorqueSpec[] = [
  // Engine
  { component: "Cylinder Head", fastener: "Head Bolts", torque: "40-45", unit: "Nm", category: "Engine", notes: "Torque in sequence, 3 stages" },
  { component: "Engine", fastener: "Spark Plugs", torque: "18-22", unit: "Nm", category: "Engine", notes: "New gasket washer" },
  { component: "Engine", fastener: "Oil Drain Plug", torque: "25-30", unit: "Nm", category: "Engine", notes: "Replace crush washer" },
  { component: "Engine", fastener: "Oil Filter", torque: "17-20", unit: "Nm", category: "Engine", notes: "Hand tight plus 3/4 turn" },
  { component: "Crankcase", fastener: "Case Bolts", torque: "10-12", unit: "Nm", category: "Engine", notes: "Torque in cross pattern" },
  
  // Transmission
  { component: "Transmission", fastener: "Fill Plug", torque: "20-25", unit: "Nm", category: "Transmission", notes: "Copper washer" },
  { component: "Clutch", fastener: "Spring Bolts", torque: "8-10", unit: "Nm", category: "Transmission", notes: "Even tightening pattern" },
  { component: "Sprocket", fastener: "Front Sprocket Nut", torque: "100-120", unit: "Nm", category: "Transmission", notes: "Lock washer required" },
  
  // Chassis & Suspension
  { component: "Fork", fastener: "Top Cap", torque: "18-23", unit: "Nm", category: "Suspension" },
  { component: "Fork", fastener: "Pinch Bolts", torque: "15-20", unit: "Nm", category: "Suspension", notes: "Upper then lower" },
  { component: "Shock", fastener: "Upper Mount", torque: "40-45", unit: "Nm", category: "Suspension" },
  { component: "Shock", fastener: "Lower Mount", torque: "55-60", unit: "Nm", category: "Suspension" },
  { component: "Swingarm", fastener: "Pivot Bolt", torque: "80-90", unit: "Nm", category: "Suspension", notes: "Bike on stand, unloaded" },
  
  // Wheels & Brakes
  { component: "Wheel", fastener: "Front Axle", torque: "60-70", unit: "Nm", category: "Wheels", notes: "Pinch bolts after axle" },
  { component: "Wheel", fastener: "Rear Axle", torque: "80-90", unit: "Nm", category: "Wheels" },
  { component: "Brake", fastener: "Caliper Mounting", torque: "25-30", unit: "Nm", category: "Brakes" },
  { component: "Brake", fastener: "Disc Mounting", torque: "20-25", unit: "Nm", category: "Brakes", notes: "Star pattern sequence" },
  { component: "Brake", fastener: "Master Cylinder", torque: "8-10", unit: "Nm", category: "Brakes" },
  
  // Exhaust
  { component: "Exhaust", fastener: "Header Nuts", torque: "18-22", unit: "Nm", category: "Exhaust", notes: "New gasket required" },
  { component: "Exhaust", fastener: "Muffler Bolts", torque: "15-18", unit: "Nm", category: "Exhaust" },
  
  // Electrical
  { component: "Battery", fastener: "Terminal Bolts", torque: "4-6", unit: "Nm", category: "Electrical", notes: "Do not overtighten" },
  { component: "Alternator", fastener: "Cover Bolts", torque: "8-10", unit: "Nm", category: "Electrical" },
];

const categories = Array.from(new Set(torqueSpecs.map(spec => spec.category)));

const TorqueSpecs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredSpecs = torqueSpecs.filter(spec => {
    const matchesSearch = 
      spec.component.toLowerCase().includes(searchTerm.toLowerCase()) ||
      spec.fastener.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (spec.notes?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    
    const matchesCategory = selectedCategory === "All" || spec.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Wrench className="h-9 w-9 text-primary" />
            Torque Specifications
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Reference guide for proper fastener torque values across all motorcycle components
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by component, fastener, or notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Badge
                variant={selectedCategory === "All" ? "default" : "outline"}
                className="cursor-pointer px-4 py-2"
                onClick={() => setSelectedCategory("All")}
              >
                All
              </Badge>
              {categories.map(category => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  className="cursor-pointer px-4 py-2"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Important Torque Information</CardTitle>
              <CardDescription>
                Always follow these guidelines when tightening fasteners
              </CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                <h4 className="font-semibold text-primary mb-1">Use Torque Wrench</h4>
                <p className="text-muted-foreground">Always use a calibrated torque wrench for critical fasteners</p>
              </div>
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold text-accent mb-1">Clean Threads</h4>
                <p className="text-muted-foreground">Ensure threads are clean and dry unless specified otherwise</p>
              </div>
              <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                <h4 className="font-semibold text-success mb-1">Follow Sequence</h4>
                <p className="text-muted-foreground">Tighten in proper sequence (star pattern for multi-bolt)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/50">
                    <TableHead className="font-semibold">Component</TableHead>
                    <TableHead className="font-semibold">Fastener</TableHead>
                    <TableHead className="font-semibold">Torque Value</TableHead>
                    <TableHead className="font-semibold">Category</TableHead>
                    <TableHead className="font-semibold">Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSpecs.map((spec, index) => (
                    <TableRow key={index} className="hover:bg-secondary/30">
                      <TableCell className="font-medium">{spec.component}</TableCell>
                      <TableCell>{spec.fastener}</TableCell>
                      <TableCell className="text-primary font-semibold">
                        {spec.torque} {spec.unit}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{spec.category}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {spec.notes || "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {filteredSpecs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No torque specifications found matching your search.</p>
          </div>
        )}

        <Card className="mt-6 border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive">⚠️ Important Warnings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>• These values are general guidelines. Always refer to your motorcycle's service manual for exact specifications.</p>
            <p>• Over-torquing can strip threads or break fasteners. Under-torquing can lead to loose components.</p>
            <p>• Some fasteners require thread locker, lubricant, or anti-seize compound - check service manual.</p>
            <p>• Aluminum components require special care - they can strip or crack easily if over-torqued.</p>
            <p>• Replace single-use fasteners (stretch bolts, lock nuts) with new ones during reassembly.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TorqueSpecs;