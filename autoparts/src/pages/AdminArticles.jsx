import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Eye, Search, Filter, BookOpen, TrendingUp, FileText, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";

const CATEGORIES = [
  { value: "all", label: "All Categories" },
  { value: "car-care", label: "Car Care" },
  { value: "diy-guide", label: "DIY Guide" },
  { value: "buying-guide", label: "Buying Guide" },
  { value: "maintenance", label: "Maintenance" },
  { value: "seasonal", label: "Seasonal" },
];

export default function AdminArticles() {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  
  const [formData, setFormData] = useState({
    title_en: "",
    slug: "",
    content_en: "",
    excerpt_en: "",
    category: "car-care",
    featured_image: "",
    is_published: false,
    is_featured: false,
    reading_time: 5,
    author_name: "AutoParts Team",
  });

  const { data: articles = [] } = useQuery({
    queryKey: ["admin-articles"],
    queryFn: () => base44.entities.Article.list("-created_date", 100),
  });

  // Stats calculations
  const stats = {
    total: articles.length,
    published: articles.filter(a => a.is_published).length,
    drafts: articles.filter(a => !a.is_published).length,
    featured: articles.filter(a => a.is_featured).length,
    totalViews: articles.reduce((sum, a) => sum + (a.views || 0), 0),
  };

  // Category counts
  const categoryCounts = CATEGORIES.slice(1).map(cat => ({
    ...cat,
    count: articles.filter(a => a.category === cat.value).length
  }));

  // Filter articles
  const filteredArticles = articles.filter(article => {
    const matchesSearch = !searchQuery || 
      article.title_en?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.author_name?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || article.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || 
      (statusFilter === "published" && article.is_published) ||
      (statusFilter === "draft" && !article.is_published);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const createArticleMutation = useMutation({
    mutationFn: (data) =>
      base44.entities.Article.create({
        ...data,
        published_at: new Date().toISOString(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      setIsDialogOpen(false);
      resetForm();
      toast.success("Article created!");
    },
  });

  const updateArticleMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Article.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      setIsDialogOpen(false);
      resetForm();
      toast.success("Article updated!");
    },
  });

  const deleteArticleMutation = useMutation({
    mutationFn: (id) => base44.entities.Article.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-articles"] });
      toast.success("Article deleted");
    },
  });

  const resetForm = () => {
    setFormData({
      title_en: "",
      slug: "",
      content_en: "",
      excerpt_en: "",
      category: "car-care",
      featured_image: "",
      is_published: false,
      is_featured: false,
      reading_time: 5,
      author_name: "AutoParts Team",
    });
    setEditingArticle(null);
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setFormData(article);
    setIsDialogOpen(true);
  };

  const handleSubmit = () =>
    editingArticle
      ? updateArticleMutation.mutate({ id: editingArticle.id, data: formData })
      : createArticleMutation.mutate(formData);

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  return (
    <AdminLayout>
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Blog Articles</h1>
            <p className="text-slate-600">Manage your blog content and articles</p>
          </div>
          <Dialog
            open={isDialogOpen}
            onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}
          >
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Article
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingArticle ? "Edit" : "Create"} Article
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label>Title</Label>
                  <Input
                    value={formData.title_en}
                    onChange={(e) => {
                      const title = e.target.value;
                      setFormData({ 
                        ...formData, 
                        title_en: title,
                        slug: editingArticle ? formData.slug : generateSlug(title)
                      });
                    }}
                  />
                </div>
                <div>
                  <Label>URL Slug</Label>
                  <Input
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    placeholder="article-slug"
                  />
                </div>
                <div>
                  <Label>Excerpt (Brief description)</Label>
                  <Textarea
                    value={formData.excerpt_en}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt_en: e.target.value })
                    }
                    rows={2}
                    placeholder="A brief summary that appears in article cards..."
                  />
                </div>
                <div>
                  <Label>Content (Markdown supported)</Label>
                  <Textarea
                    value={formData.content_en}
                    onChange={(e) =>
                      setFormData({ ...formData, content_en: e.target.value })
                    }
                    rows={10}
                    className="font-mono text-sm"
                    placeholder="# Article Title&#10;&#10;Write your article content here using markdown..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        setFormData({ ...formData, category: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="car-care">Car Care</SelectItem>
                        <SelectItem value="diy-guide">DIY Guide</SelectItem>
                        <SelectItem value="buying-guide">Buying Guide</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="seasonal">Seasonal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Author Name</Label>
                    <Input
                      value={formData.author_name}
                      onChange={(e) =>
                        setFormData({ ...formData, author_name: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Reading Time (minutes)</Label>
                    <Input
                      type="number"
                      value={formData.reading_time}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          reading_time: parseInt(e.target.value) || 5,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label>Featured Image URL</Label>
                    <Input
                      value={formData.featured_image}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          featured_image: e.target.value,
                        })
                      }
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <Checkbox
                      checked={formData.is_published}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, is_published: checked })
                      }
                    />
                    <span className="text-sm">Published</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <Checkbox
                      checked={formData.is_featured}
                      onCheckedChange={(checked) =>
                        setFormData({ ...formData, is_featured: checked })
                      }
                    />
                    <span className="text-sm">Featured</span>
                  </label>
                </div>
                <Button className="w-full" onClick={handleSubmit}>
                  {editingArticle ? "Update" : "Create"} Article
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-xs text-slate-500">Total Articles</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.published}</p>
                  <p className="text-xs text-slate-500">Published</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Edit className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.drafts}</p>
                  <p className="text-xs text-slate-500">Drafts</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Star className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.featured}</p>
                  <p className="text-xs text-slate-500">Featured</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</p>
                  <p className="text-xs text-slate-500">Total Views</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat.value}
              variant={categoryFilter === cat.value ? "default" : "outline"}
              size="sm"
              onClick={() => setCategoryFilter(cat.value)}
              className="capitalize"
            >
              {cat.label}
              {cat.value !== "all" && (
                <span className="ml-1 text-xs opacity-70">
                  ({categoryCounts.find(c => c.value === cat.value)?.count || 0})
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Search and Status Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search articles by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Drafts</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Articles Table */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left p-4 text-sm font-semibold">Article</th>
                <th className="text-left p-4 text-sm font-semibold">Category</th>
                <th className="text-left p-4 text-sm font-semibold">Author</th>
                <th className="text-left p-4 text-sm font-semibold">Views</th>
                <th className="text-left p-4 text-sm font-semibold">Status</th>
                <th className="text-right p-4 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No articles found matching your criteria
                  </td>
                </tr>
              ) : (
                filteredArticles.map((article) => (
                  <tr key={article.id} className="border-b hover:bg-slate-50">
                    <td className="p-4">
                      <div className="flex items-start gap-3">
                        {article.featured_image && (
                          <img 
                            src={article.featured_image} 
                            alt="" 
                            className="w-16 h-12 object-cover rounded"
                          />
                        )}
                        <div>
                          <p className="font-medium text-slate-800 line-clamp-1">
                            {article.title_en}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1 max-w-xs">
                            {article.excerpt_en}
                          </p>
                          <div className="flex gap-1 mt-1">
                            {article.is_featured && (
                              <Badge className="bg-amber-500 text-xs">Featured</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary" className="capitalize">
                        {article.category?.replace("-", " ")}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-slate-600">
                      {article.author_name || "AutoParts Team"}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Eye className="w-4 h-4" />
                        <span>{(article.views || 0).toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant={article.is_published ? "default" : "secondary"}
                        className={article.is_published ? "bg-green-600" : ""}
                      >
                        {article.is_published ? "Published" : "Draft"}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(article)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500"
                          onClick={() => {
                            if (confirm("Delete this article?"))
                              deleteArticleMutation.mutate(article.id);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
