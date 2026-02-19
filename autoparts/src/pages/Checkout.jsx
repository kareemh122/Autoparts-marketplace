import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  Check,
  ChevronRight,
  CreditCard,
  Truck,
  MapPin,
  User,
  Phone,
  Mail,
  Building,
  Home,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function Checkout() {
  const queryClient = useQueryClient();
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    postal_code: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [notes, setNotes] = useState("");

  const { data: cartItems = [] } = useQuery({
    queryKey: ["cart-items"],
    queryFn: async () => {
      try {
        const user = await base44.auth.me();
        if (user) return base44.entities.CartItem.filter({ user_id: user.id });
      } catch {
        return [];
      }
      return [];
    },
  });

  const { data: user } = useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      try {
        return await base44.auth.me();
      } catch {
        return null;
      }
    },
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0,
  );
  const shipping = subtotal >= 1000 ? 0 : 50;
  const total = subtotal + shipping;
  const deposit = total * 0.25;

  const createOrderMutation = useMutation({
    mutationFn: async () => {
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

      const order = await base44.entities.Order.create({
        order_number: orderNumber,
        user_id: user?.id,
        status: "pending",
        items: cartItems.map((item) => ({
          product_id: item.product_id,
          product_name: item.product_name,
          product_image: item.product_image,
          quantity: item.quantity,
          unit_price: item.product_price,
          total_price: item.product_price * item.quantity,
        })),
        subtotal,
        discount_amount: 0,
        shipping_amount: shipping,
        total,
        deposit_amount: deposit,
        remaining_amount: total - deposit,
        shipping_address: shippingAddress,
        payment_method: paymentMethod,
        payment_status: "pending",
        notes,
      });

      // Clear cart
      await Promise.all(
        cartItems.map((item) => base44.entities.CartItem.delete(item.id)),
      );

      return order;
    },
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ["cart-items"] });
      toast.success("Order placed successfully!");
      window.location.href = `${createPageUrl("OrderConfirmation")}?order=${order.order_number}`;
    },
    onError: (error) => {
      toast.error(error.message || "Failed to place order");
    },
  });

  const steps = [
    { id: 1, name: "Shipping", icon: MapPin },
    { id: 2, name: "Payment", icon: CreditCard },
    { id: 3, name: "Review", icon: Check },
  ];

  const handleNextStep = () => {
    if (step === 1) {
      if (
        !shippingAddress.name ||
        !shippingAddress.phone ||
        !shippingAddress.address ||
        !shippingAddress.city
      ) {
        toast.error("Please fill in all required fields");
        return;
      }
    }
    setStep(step + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <AnimatedSection className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((s, i) => (
              <React.Fragment key={s.id}>
                <div
                  className={`flex items-center gap-2 ${step >= s.id ? "text-blue-600" : "text-slate-400"}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step > s.id
                        ? "bg-green-500 text-white"
                        : step === s.id
                          ? "bg-blue-600 text-white"
                          : "bg-slate-200"
                    }`}
                  >
                    {step > s.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <s.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className="font-medium hidden sm:inline">{s.name}</span>
                </div>
                {i < steps.length - 1 && (
                  <ChevronRight className="w-5 h-5 mx-4 text-slate-300" />
                )}
              </React.Fragment>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <div className="bg-white rounded-2xl p-6 border border-slate-100">
                {/* Step 1: Shipping */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Shipping Address
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Full Name *</Label>
                        <Input
                          placeholder="John Doe"
                          value={shippingAddress.name}
                          onChange={(e) =>
                            setShippingAddress({
                              ...shippingAddress,
                              name: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Phone Number *</Label>
                        <Input
                          placeholder="01012345678"
                          value={shippingAddress.phone}
                          onChange={(e) =>
                            setShippingAddress({
                              ...shippingAddress,
                              phone: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <Label>Street Address *</Label>
                      <Input
                        placeholder="123 Main Street, Apartment 4B"
                        value={shippingAddress.address}
                        onChange={(e) =>
                          setShippingAddress({
                            ...shippingAddress,
                            address: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>City *</Label>
                        <Input
                          placeholder="Cairo"
                          value={shippingAddress.city}
                          onChange={(e) =>
                            setShippingAddress({
                              ...shippingAddress,
                              city: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Postal Code</Label>
                        <Input
                          placeholder="12345"
                          value={shippingAddress.postal_code}
                          onChange={(e) =>
                            setShippingAddress({
                              ...shippingAddress,
                              postal_code: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <Label>Order Notes (Optional)</Label>
                      <Textarea
                        placeholder="Any special instructions for delivery..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Payment */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Payment Method
                    </h2>

                    <RadioGroup
                      value={paymentMethod}
                      onValueChange={setPaymentMethod}
                    >
                      <div
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          paymentMethod === "cash"
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200"
                        }`}
                      >
                        <label className="flex items-start gap-4 cursor-pointer">
                          <RadioGroupItem value="cash" id="cash" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Truck className="w-5 h-5 text-green-600" />
                              <span className="font-semibold">
                                Cash on Delivery
                              </span>
                            </div>
                            <p className="text-sm text-slate-600 mt-1">
                              Pay 25% deposit online, remaining on delivery
                            </p>
                          </div>
                        </label>
                      </div>

                      <div
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          paymentMethod === "visa"
                            ? "border-blue-600 bg-blue-50"
                            : "border-slate-200"
                        }`}
                      >
                        <label className="flex items-start gap-4 cursor-pointer">
                          <RadioGroupItem value="visa" id="visa" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <CreditCard className="w-5 h-5 text-blue-600" />
                              <span className="font-semibold">
                                Credit/Debit Card
                              </span>
                            </div>
                            <p className="text-sm text-slate-600 mt-1">
                              Pay full amount securely via Paymob
                            </p>
                          </div>
                        </label>
                      </div>
                    </RadioGroup>

                    <div className="p-4 bg-amber-50 rounded-xl">
                      <p className="text-sm text-amber-800">
                        <strong>Note:</strong> A 25% deposit (EGP{" "}
                        {deposit.toLocaleString()}) is required to confirm your
                        order.
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                      <Check className="w-5 h-5" />
                      Review Your Order
                    </h2>

                    {/* Shipping Summary */}
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-slate-800">
                          Shipping Address
                        </h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setStep(1)}
                        >
                          Edit
                        </Button>
                      </div>
                      <p className="text-slate-600">{shippingAddress.name}</p>
                      <p className="text-slate-600">{shippingAddress.phone}</p>
                      <p className="text-slate-600">
                        {shippingAddress.address}
                      </p>
                      <p className="text-slate-600">
                        {shippingAddress.city} {shippingAddress.postal_code}
                      </p>
                    </div>

                    {/* Payment Summary */}
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-slate-800">
                          Payment Method
                        </h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setStep(2)}
                        >
                          Edit
                        </Button>
                      </div>
                      <p className="text-slate-600">
                        {paymentMethod === "cash"
                          ? "Cash on Delivery"
                          : "Credit/Debit Card"}
                      </p>
                    </div>

                    {/* Items Summary */}
                    <div className="border-t pt-4">
                      <h3 className="font-semibold text-slate-800 mb-4">
                        Order Items
                      </h3>
                      <div className="space-y-3">
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-4"
                          >
                            <img
                              src={
                                item.product_image ||
                                "https://via.placeholder.com/60"
                              }
                              alt={item.product_name}
                              className="w-14 h-14 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-slate-800 line-clamp-1">
                                {item.product_name}
                              </p>
                              <p className="text-sm text-slate-500">
                                Qty: {item.quantity}
                              </p>
                            </div>
                            <p className="font-semibold">
                              EGP{" "}
                              {(
                                item.product_price * item.quantity
                              ).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  {step > 1 ? (
                    <Button variant="outline" onClick={() => setStep(step - 1)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                  ) : (
                    <Link to={createPageUrl("Cart")}>
                      <Button variant="outline">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Cart
                      </Button>
                    </Link>
                  )}

                  {step < 3 ? (
                    <Button
                      onClick={handleNextStep}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Continue
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={() => createOrderMutation.mutate()}
                      disabled={createOrderMutation.isPending}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {createOrderMutation.isPending
                        ? "Processing..."
                        : "Place Order"}
                      <Check className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-6 border border-slate-100 sticky top-24">
                <h2 className="text-lg font-bold text-slate-800 mb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 pb-4 border-b">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-slate-600">
                        {item.product_name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        EGP{" "}
                        {(item.product_price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 py-4 border-b">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>EGP {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : `EGP ${shipping}`}</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold text-slate-800 py-4">
                  <span>Total</span>
                  <span>EGP {total.toLocaleString()}</span>
                </div>

                <div className="p-4 bg-blue-50 rounded-xl">
                  <div className="flex justify-between text-blue-800 font-medium">
                    <span>Deposit (25%)</span>
                    <span>EGP {deposit.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-blue-600 mt-1">
                    Remaining: EGP {(total - deposit).toLocaleString()} on
                    delivery
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
