import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Car,
  Calendar,
  Gauge,
  Plus,
  Wrench,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function Maintenance() {
  const queryClient = useQueryClient();
  const [isAddingVehicle, setIsAddingVehicle] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    car_model_id: "",
    year: new Date().getFullYear(),
    nickname: "",
    current_mileage: 0,
  });

  const { data: user } = useQuery({
    queryKey: ["current-user"],
    queryFn: () => base44.auth.me(),
  });

  const { data: userVehicles = [] } = useQuery({
    queryKey: ["user-vehicles"],
    queryFn: async () => {
      if (!user) return [];
      return base44.entities.UserVehicle.filter({ user_id: user.id });
    },
    enabled: !!user,
  });

  const { data: carModels = [] } = useQuery({
    queryKey: ["car-models"],
    queryFn: () => base44.entities.CarModel.list("brand", 100),
  });

  const { data: maintenanceSchedules = [] } = useQuery({
    queryKey: ["maintenance-schedules"],
    queryFn: () => base44.entities.MaintenanceSchedule.list("interval_km", 100),
  });

  const addVehicleMutation = useMutation({
    mutationFn: (data) =>
      base44.entities.UserVehicle.create({ ...data, user_id: user.id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-vehicles"] });
      setIsAddingVehicle(false);
      setNewVehicle({
        car_model_id: "",
        year: new Date().getFullYear(),
        nickname: "",
        current_mileage: 0,
      });
      toast.success("Vehicle added!");
    },
  });

  const priorityColors = {
    critical: "bg-red-100 text-red-800 border-red-200",
    important: "bg-amber-100 text-amber-800 border-amber-200",
    recommended: "bg-blue-100 text-blue-800 border-blue-200",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AnimatedSection>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Maintenance Schedule
          </h1>
          <p className="text-slate-600 mb-8">
            Keep your vehicle in top condition with our maintenance tracking
          </p>
        </AnimatedSection>

        {/* My Vehicles */}
        <AnimatedSection delay={0.1} className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">My Vehicles</h2>
            <Dialog open={isAddingVehicle} onOpenChange={setIsAddingVehicle}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vehicle
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Vehicle</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Label>Car Model</Label>
                    <Select
                      value={newVehicle.car_model_id}
                      onValueChange={(value) =>
                        setNewVehicle({ ...newVehicle, car_model_id: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent>
                        {carModels.map((model) => (
                          <SelectItem key={model.id} value={model.id}>
                            {model.brand} {model.model}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Year</Label>
                    <Input
                      type="number"
                      value={newVehicle.year}
                      onChange={(e) =>
                        setNewVehicle({
                          ...newVehicle,
                          year: parseInt(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label>Nickname (Optional)</Label>
                    <Input
                      placeholder="My Car"
                      value={newVehicle.nickname}
                      onChange={(e) =>
                        setNewVehicle({
                          ...newVehicle,
                          nickname: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label>Current Mileage (km)</Label>
                    <Input
                      type="number"
                      value={newVehicle.current_mileage}
                      onChange={(e) =>
                        setNewVehicle({
                          ...newVehicle,
                          current_mileage: parseInt(e.target.value),
                        })
                      }
                    />
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => addVehicleMutation.mutate(newVehicle)}
                  >
                    Add Vehicle
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {userVehicles.map((vehicle) => {
              const model = carModels.find(
                (m) => m.id === vehicle.car_model_id,
              );
              return (
                <Card key={vehicle.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                        <Car className="w-6 h-6 text-blue-600" />
                      </div>
                      <Badge variant="secondary">{vehicle.year}</Badge>
                    </div>
                    <h3 className="font-bold text-slate-800">
                      {vehicle.nickname || `${model?.brand} ${model?.model}`}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-sm text-slate-600">
                      <Gauge className="w-4 h-4" />
                      <span>
                        {vehicle.current_mileage?.toLocaleString()} km
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            {userVehicles.length === 0 && (
              <div className="col-span-full text-center py-8 bg-white rounded-xl border">
                <Car className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                <p className="text-slate-500">No vehicles added yet</p>
              </div>
            )}
          </div>
        </AnimatedSection>

        {/* Maintenance Schedule */}
        <AnimatedSection delay={0.2}>
          <h2 className="text-xl font-bold text-slate-800 mb-6">
            Recommended Maintenance
          </h2>
          <StaggerContainer className="space-y-4" staggerDelay={0.05}>
            {maintenanceSchedules.map((schedule) => (
              <StaggerItem key={schedule.id}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Wrench className="w-5 h-5 text-blue-600" />
                          <h3 className="font-bold text-slate-800 capitalize">
                            {schedule.service_type?.replace("-", " ")}
                          </h3>
                          <Badge
                            variant="outline"
                            className={priorityColors[schedule.priority]}
                          >
                            {schedule.priority}
                          </Badge>
                        </div>
                        <p className="text-slate-600 mb-3">
                          {schedule.description_en}
                        </p>
                        <div className="flex gap-4 text-sm text-slate-500">
                          <span>
                            Every {schedule.interval_km?.toLocaleString()} km
                          </span>
                          <span>or {schedule.interval_months} months</span>
                        </div>
                      </div>
                      {schedule.related_product_ids?.length > 0 && (
                        <Link to={createPageUrl("Products")}>
                          <Button variant="outline" size="sm">
                            View Parts
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </AnimatedSection>

        {/* Recommended Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
              Recommended Parts
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
