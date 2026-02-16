import AdminLayout from "@/components/admin/AdminLayout";
import { FileText, Edit, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const cmsItems = [
  {
    title: "Homepage Hero",
    description: "Main hero section content",
    lastUpdated: "Jan 10, 2024",
  },
  {
    title: "How It Works",
    description: "Step-by-step guide content",
    lastUpdated: "Jan 8, 2024",
  },
  {
    title: "About Page",
    description: "Company information",
    lastUpdated: "Jan 5, 2024",
  },
  {
    title: "FAQ Section",
    description: "Frequently asked questions",
    lastUpdated: "Jan 3, 2024",
  },
];

const blogPosts = [
  {
    title: "The Future of Real Estate Investment",
    status: "Published",
    date: "Jan 15, 2024",
  },
  {
    title: "Why Fractional Ownership is the Next Big Thing",
    status: "Published",
    date: "Jan 10, 2024",
  },
  {
    title: "Building a Diversified Portfolio",
    status: "Draft",
    date: "Jan 5, 2024",
  },
];

const AdminCMS = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            Content Management
          </h1>
          <p className="text-muted-foreground">
            Manage website content and blog posts
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Page Content */}
          <div className="admin-card">
            <h3 className="font-semibold text-white mb-6">Page Content</h3>
            <div className="space-y-4">
              {cmsItems.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{item.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">
                      {item.lastUpdated}
                    </span>
                    <button
                      onClick={() =>
                        toast({
                          title: "Dev Mode",
                          description: "Edit action not available in Dev.",
                        })
                      }
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <Edit className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Blog Posts */}
          <div className="admin-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-white">Blog Posts</h3>
              <button
                onClick={() =>
                  toast({
                    title: "Dev Mode",
                    description: "Create action not available in Dev.",
                  })
                }
                className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Post
              </button>
            </div>
            <div className="space-y-4">
              {blogPosts.map((post, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div>
                    <p className="font-medium text-white">{post.title}</p>
                    <p className="text-sm text-muted-foreground">{post.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`status-badge ${
                        post.status === "Published"
                          ? "status-open"
                          : "bg-orange-500/20 text-orange-400"
                      }`}
                    >
                      {post.status}
                    </span>
                    <button
                      onClick={() =>
                        toast({
                          title: "Dev Mode",
                          description: "Edit action not available in Dev.",
                        })
                      }
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <Edit className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminCMS;
