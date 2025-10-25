import { useState } from "react";
import { Calendar, Wrench, Plus, Trash2, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface ServiceRecord {
  id: string;
  date: string;
  mileage: string;
  service: string;
  description: string;
  cost: string;
  performedBy: string;
}

const ServiceHistory = () => {
  const { toast } = useToast();
  const [records, setRecords] = useState<ServiceRecord[]>([
    {
      id: "1",
      date: "2024-01-15",
      mileage: "5000",
      service: "Oil Change",
      description: "Changed engine oil and oil filter with synthetic 10W-40",
      cost: "$45",
      performedBy: "Self"
    },
    {
      id: "2",
      date: "2024-03-20",
      mileage: "7500",
      service: "Chain Maintenance",
      description: "Cleaned and lubricated drive chain, adjusted tension",
      cost: "$0",
      performedBy: "Self"
    }
  ]);

  const [isOpen, setIsOpen] = useState(false);
  const [newRecord, setNewRecord] = useState<Omit<ServiceRecord, "id">>({
    date: "",
    mileage: "",
    service: "",
    description: "",
    cost: "",
    performedBy: ""
  });

  const handleAddRecord = () => {
    if (!newRecord.date || !newRecord.service) {
      toast({
        title: "Missing Information",
        description: "Please fill in at least the date and service type.",
        variant: "destructive"
      });
      return;
    }

    const record: ServiceRecord = {
      id: Date.now().toString(),
      ...newRecord
    };

    setRecords([record, ...records]);
    setNewRecord({
      date: "",
      mileage: "",
      service: "",
      description: "",
      cost: "",
      performedBy: ""
    });
    setIsOpen(false);

    toast({
      title: "Service Record Added",
      description: "Your maintenance record has been saved successfully."
    });
  };

  const handleDeleteRecord = (id: string) => {
    setRecords(records.filter(record => record.id !== id));
    toast({
      title: "Record Deleted",
      description: "Service record has been removed."
    });
  };

  const exportToCSV = () => {
    const headers = ["Date", "Mileage", "Service", "Description", "Cost", "Performed By"];
    const csv = [
      headers.join(","),
      ...records.map(r => [r.date, r.mileage, r.service, r.description, r.cost, r.performedBy].join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "motorcycle-service-history.csv";
    a.click();

    toast({
      title: "Export Successful",
      description: "Service history exported to CSV file."
    });
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
              <Wrench className="h-9 w-9 text-primary" />
              Service History
            </h1>
            <p className="text-lg text-muted-foreground">
              Track all maintenance and service performed on your motorcycle
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={exportToCSV} variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Service Record
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle>Add New Service Record</DialogTitle>
                  <DialogDescription>
                    Enter details about the maintenance or service performed
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        value={newRecord.date}
                        onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mileage">Mileage</Label>
                      <Input
                        id="mileage"
                        type="number"
                        placeholder="e.g., 5000"
                        value={newRecord.mileage}
                        onChange={(e) => setNewRecord({ ...newRecord, mileage: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Type *</Label>
                    <Input
                      id="service"
                      placeholder="e.g., Oil Change, Tire Replacement"
                      value={newRecord.service}
                      onChange={(e) => setNewRecord({ ...newRecord, service: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Additional details about the service..."
                      value={newRecord.description}
                      onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cost">Cost</Label>
                      <Input
                        id="cost"
                        placeholder="e.g., $45"
                        value={newRecord.cost}
                        onChange={(e) => setNewRecord({ ...newRecord, cost: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="performedBy">Performed By</Label>
                      <Input
                        id="performedBy"
                        placeholder="e.g., Self, Shop Name"
                        value={newRecord.performedBy}
                        onChange={(e) => setNewRecord({ ...newRecord, performedBy: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddRecord}>Save Record</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {records.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Service Records</h3>
              <p className="text-muted-foreground mb-4">Start tracking your motorcycle maintenance</p>
              <Button onClick={() => setIsOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add First Record
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {records.map((record) => (
              <Card key={record.id} className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-primary/20 border border-primary/30">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{record.service}</CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-1">
                          <span>{new Date(record.date).toLocaleDateString()}</span>
                          {record.mileage && <span>• {record.mileage} miles</span>}
                          {record.cost && <span>• {record.cost}</span>}
                        </CardDescription>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteRecord(record.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                {(record.description || record.performedBy) && (
                  <CardContent className="pt-0">
                    {record.description && (
                      <p className="text-sm text-foreground mb-2">{record.description}</p>
                    )}
                    {record.performedBy && (
                      <p className="text-sm text-muted-foreground">Performed by: {record.performedBy}</p>
                    )}
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceHistory;