import React, { useState } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Star, Edit, Trash2, Plus, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

export default function MyReviews() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewData, setReviewData] = useState({ title: "", comment: "" });

  const { data: user } = useQuery({
    queryKey: ["current-user"],
    queryFn: () => base44.auth.me(),
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["my-reviews"],
    queryFn: async () => {
      if (!user) return [];
      return base44.entities.Review.filter(
        { user_id: user.id },
        "-created_date",
        100,
      );
    },
    enabled: !!user,
  });

  const deleteReviewMutation = useMutation({
    mutationFn: (id) => base44.entities.Review.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-reviews"] });
      toast.success("Review deleted");
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-slate-50"
    >
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <AnimatedSection>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">My Reviews</h1>
          <p className="text-slate-600 mb-8">
            {reviews.length} reviews written
          </p>
        </AnimatedSection>

        {reviews.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <MessageSquare className="w-16 h-16 mx-auto text-slate-300 mb-4" />
            <h2 className="text-xl font-bold text-slate-800 mb-2">
              No reviews yet
            </h2>
            <p className="text-slate-600 mb-6">
              Share your experience with products you've purchased
            </p>
            <Link to={createPageUrl("Orders")}>
              <Button>View Orders</Button>
            </Link>
          </div>
        ) : (
          <StaggerContainer className="space-y-4" staggerDelay={0.05}>
            {reviews.map((review) => (
              <StaggerItem key={review.id}>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"}`}
                            />
                          ))}
                        </div>
                        {review.title && (
                          <h3 className="font-bold text-slate-800 mb-1">
                            {review.title}
                          </h3>
                        )}
                        <p className="text-slate-600">{review.comment}</p>
                        <div className="flex items-center gap-2 mt-3">
                          <Badge
                            variant={
                              review.is_approved ? "default" : "secondary"
                            }
                          >
                            {review.is_approved
                              ? "Published"
                              : "Pending Approval"}
                          </Badge>
                          <span className="text-sm text-slate-500">
                            {new Date(review.created_date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={() => {
                          if (confirm("Delete review?"))
                            deleteReviewMutation.mutate(review.id);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}
