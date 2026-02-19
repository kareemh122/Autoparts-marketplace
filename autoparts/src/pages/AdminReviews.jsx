import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Star, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";

export default function AdminReviews() {
  const queryClient = useQueryClient();

  const { data: reviews = [] } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: () => base44.entities.Review.list("-created_date", 200),
  });

  const updateReviewMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Review.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
      toast.success("Review updated!");
    },
  });

  const deleteReviewMutation = useMutation({
    mutationFn: (id) => base44.entities.Review.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
      toast.success("Review deleted");
    },
  });

  const pendingReviews = reviews.filter((r) => !r.is_approved);
  const approvedReviews = reviews.filter((r) => r.is_approved);

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Reviews Management
        </h1>

        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Pending Approval ({pendingReviews.length})
          </h2>
          <div className="space-y-4">
            {pendingReviews.map((review) => (
              <div
                key={review.id}
                className="bg-amber-50 border border-amber-200 rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold text-slate-800">
                      {review.user_name || "Anonymous"}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-300"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() =>
                        updateReviewMutation.mutate({
                          id: review.id,
                          data: { is_approved: true },
                        })
                      }
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600"
                      onClick={() => {
                        if (confirm("Delete?"))
                          deleteReviewMutation.mutate(review.id);
                      }}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
                {review.title && (
                  <p className="font-medium mb-2">{review.title}</p>
                )}
                <p className="text-slate-600">{review.comment}</p>
              </div>
            ))}
            {pendingReviews.length === 0 && (
              <div className="text-center py-8 text-slate-500 bg-white rounded-xl border">
                No pending reviews
              </div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Approved Reviews ({approvedReviews.length})
          </h2>
          <div className="bg-white rounded-xl border overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="text-left p-4 text-sm font-semibold">
                    Customer
                  </th>
                  <th className="text-left p-4 text-sm font-semibold">
                    Rating
                  </th>
                  <th className="text-left p-4 text-sm font-semibold">
                    Comment
                  </th>
                  <th className="text-left p-4 text-sm font-semibold">Date</th>
                  <th className="text-right p-4 text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {approvedReviews.map((review) => (
                  <tr key={review.id} className="border-b hover:bg-slate-50">
                    <td className="p-4">{review.user_name || "Anonymous"}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 text-amber-400 fill-amber-400"
                          />
                        ))}
                      </div>
                    </td>
                    <td className="p-4 max-w-md truncate">{review.comment}</td>
                    <td className="p-4 text-sm">
                      {new Date(review.created_date).toLocaleDateString()}
                    </td>
                    <td className="p-4 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-500"
                        onClick={() => {
                          if (confirm("Unpublish?"))
                            updateReviewMutation.mutate({
                              id: review.id,
                              data: { is_approved: false },
                            });
                        }}
                      >
                        Unpublish
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
