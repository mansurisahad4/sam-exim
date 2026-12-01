import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ShieldCheck,
  Lock,
  User,
  Eye,
  EyeOff,
  LogOut,
  Inbox,
  Package,
  FileText,
  Settings,
  Search,
  Trash2,
  ExternalLink,
  Plus,
  CheckCircle2,
  Clock,
  PhoneCall,
  Check,
  Globe,
  TrendingUp,
  BarChart3,
  RefreshCw,
  Download,
  AlertCircle,
  X,
  Building,
  Mail,
  Phone,
  Filter,
} from "lucide-react";
import { adminStore, Inquiry } from "@/lib/admin-store";
import { categories, company, Product } from "@/data/site";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — SAM Exim" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Login form state
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Dashboard state
  const [activeTab, setActiveTab] = useState<"overview" | "inquiries" | "products" | "blogs" | "settings">("overview");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [inquirySearch, setInquirySearch] = useState("");
  const [inquiryFilter, setInquiryFilter] = useState<"all" | "new" | "in_progress" | "contacted" | "closed">("all");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  // New product modal
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: "",
    slug: "",
    category: "whole-spices",
    shortDesc: "",
    description: "",
    image: "/images/Whole-Spices.jpg",
  });

  // Settings state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [settingsMessage, setSettingsMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    // Check initial auth state safely on client
    const isAuth = adminStore.isAuthenticated();
    setAuthenticated(isAuth);
    if (isAuth) {
      loadData();
    }
    setLoading(false);
  }, []);

  const loadData = () => {
    setInquiries(adminStore.getInquiries());
    setProducts(adminStore.getProducts());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = adminStore.login(username, password);
    if (res.success) {
      setAuthenticated(true);
      loadData();
    } else {
      setLoginError(res.message || "Invalid credentials. Try username: admin, password: Samexim@2026");
    }
  };

  const handleFillDemo = () => {
    setUsername("admin");
    setPassword("Samexim@2026");
    setLoginError("");
  };

  const handleLogout = () => {
    adminStore.logout();
    setAuthenticated(false);
    setUsername("");
    setPassword("");
  };

  const handleUpdateStatus = (id: string, status: Inquiry["status"]) => {
    adminStore.updateInquiryStatus(id, status);
    loadData();
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, status } : null));
    }
  };

  const handleDeleteInquiry = (id: string) => {
    if (confirm("Are you sure you want to delete this enquiry?")) {
      adminStore.deleteInquiry(id);
      loadData();
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
    }
  };

  const handleExportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ["ID", "Name", "Email", "Phone", "Category", "Status", "Date", "Message"];
    const rows = inquiries.map((inq) => [
      inq.id,
      `"${inq.name.replace(/"/g, '""')}"`,
      inq.email,
      inq.phone,
      inq.productCategory,
      inq.status,
      new Date(inq.createdAt).toLocaleDateString(),
      `"${inq.message.replace(/"/g, '""')}"`,
    ]);
    const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `samexim_enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.shortDesc) {
      alert("Please fill in the product name and short description.");
      return;
    }
    const slug = (newProduct.slug || newProduct.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const fullProduct: Product = {
      slug,
      name: newProduct.name,
      category: newProduct.category || "whole-spices",
      image: newProduct.image || "/images/Whole-Spices.jpg",
      shortDesc: newProduct.shortDesc,
      description: newProduct.description || newProduct.shortDesc,
      specs: [
        { label: "Origin", value: "India" },
        { label: "Packaging", value: "10kg / 25kg / 50kg Bags" },
      ],
    };

    adminStore.addProduct(fullProduct);
    loadData();
    setShowAddProduct(false);
    setNewProduct({
      name: "",
      slug: "",
      category: "whole-spices",
      shortDesc: "",
      description: "",
      image: "/images/Whole-Spices.jpg",
    });
  };

  const handleDeleteProduct = (slug: string) => {
    if (confirm("Are you sure you want to remove this product from the catalog?")) {
      adminStore.deleteProduct(slug);
      loadData();
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsMessage(null);
    if (!newPassword || newPassword.length < 6) {
      setSettingsMessage({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSettingsMessage({ type: "error", text: "Passwords do not match." });
      return;
    }
    adminStore.updateCredentials(newPassword);
    setSettingsMessage({ type: "success", text: "Admin password updated successfully!" });
    setNewPassword("");
    setConfirmPassword("");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="size-10 animate-spin rounded-full border-4 border-red-600 border-t-transparent" />
          <p className="text-sm font-medium text-gray-500">Loading SAM Exim Admin...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // 1. UNAUTHENTICATED: LOGIN VIEW
  // ==========================================
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1c0f0d] via-[#281512] to-[#120807] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <Link to="/" className="inline-flex items-center justify-center">
            <div className="grid size-20 place-items-center rounded-2xl bg-white p-2 shadow-2xl ring-4 ring-red-500/20">
              <img src={company.logo} alt={company.name} className="max-h-full max-w-full object-contain" />
            </div>
          </Link>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            SAM Exim Admin Desk
          </h2>
          <p className="mt-2 text-sm text-gray-300">
            Export Desk & Operations Management System
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
          <div className="bg-white/95 backdrop-blur-md py-8 px-6 shadow-2xl rounded-3xl sm:px-10 border border-white/20">
            {/* Demo Credentials Helper Box */}
            <div className="mb-6 rounded-2xl border border-red-100 bg-red-50/80 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="size-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs text-gray-700">
                  <p className="font-bold text-gray-900 mb-1">Default Admin Credentials:</p>
                  <p className="text-gray-800">
                    <span className="font-semibold">Username / ID:</span> <code className="bg-white px-1.5 py-0.5 rounded border border-red-200 font-mono text-red-700 font-bold">admin</code>
                  </p>
                  <p className="mt-1 text-gray-800">
                    <span className="font-semibold">Password:</span> <code className="bg-white px-1.5 py-0.5 rounded border border-red-200 font-mono text-red-700 font-bold">Samexim@2026</code>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="mt-3 w-full rounded-xl bg-red-600/10 py-1.5 text-xs font-bold text-red-700 hover:bg-red-600/20 transition-colors"
              >
                Auto-Fill Demo Credentials
              </button>
            </div>

            {loginError && (
              <div className="mb-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0 text-red-600" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                  Username or Admin ID
                </label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <User className="size-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="admin or admin@samexim.com"
                    className="block w-full rounded-xl border border-gray-300 pl-10 pr-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                  Password
                </label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="size-4 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="block w-full rounded-xl border border-gray-300 pl-10 pr-10 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-[#ff0f39] hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all cursor-pointer"
                >
                  Sign In to Admin Dashboard
                </button>
              </div>
            </form>

            <div className="mt-6 border-t border-gray-100 pt-4 text-center">
              <Link to="/" className="text-xs font-semibold text-gray-500 hover:text-gray-900">
                ← Back to SAM Exim Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 2. AUTHENTICATED: DASHBOARD VIEW
  // ==========================================
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesFilter = inquiryFilter === "all" || inq.status === inquiryFilter;
    const matchesSearch =
      inq.name.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.email.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.productCategory.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.message.toLowerCase().includes(inquirySearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* Top Admin Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#1c0f0d] text-white shadow-md border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-white p-1 shadow">
              <img src={company.logo} alt="SAM Exim" className="max-h-full max-w-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-wide uppercase">SAM Exim</span>
                <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Admin Console
                </span>
              </div>
              <p className="text-[11px] text-gray-400">Export Desk Management & Leads Hub</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <ExternalLink className="size-3.5" />
              View Public Website
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600/80 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700 transition-colors cursor-pointer"
            >
              <LogOut className="size-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="bg-[#281512] border-t border-white/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1">
            <TabButton
              active={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
              icon={<BarChart3 className="size-4" />}
              label="Overview"
            />
            <TabButton
              active={activeTab === "inquiries"}
              onClick={() => setActiveTab("inquiries")}
              icon={<Inbox className="size-4" />}
              label="Enquiries Desk"
              badge={newInquiriesCount > 0 ? newInquiriesCount : undefined}
            />
            <TabButton
              active={activeTab === "products"}
              onClick={() => setActiveTab("products")}
              icon={<Package className="size-4" />}
              label="Product Catalog"
              badge={products.length}
            />
            <TabButton
              active={activeTab === "blogs"}
              onClick={() => setActiveTab("blogs")}
              icon={<FileText className="size-4" />}
              label="Trade Insights"
            />
            <TabButton
              active={activeTab === "settings"}
              onClick={() => setActiveTab("settings")}
              icon={<Settings className="size-4" />}
              label="Settings & Security"
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ==================================================== */}
        {/* TAB 1: OVERVIEW */}
        {/* ==================================================== */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Metric Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Enquiries"
                value={inquiries.length}
                subtitle={`${newInquiriesCount} new / pending quotes`}
                icon={<Inbox className="size-6 text-red-600" />}
                trend="+18% this month"
              />
              <StatCard
                title="Catalog Items"
                value={products.length}
                subtitle={`${categories.length} core commodity categories`}
                icon={<Package className="size-6 text-blue-600" />}
                trend="Export Ready"
              />
              <StatCard
                title="Global Destination Ports"
                value="40+"
                subtitle="Middle East, Europe, Americas, APAC"
                icon={<Globe className="size-6 text-emerald-600" />}
                trend="Active Shipments"
              />
              <StatCard
                title="Admin Security"
                value="Active"
                subtitle="Session authenticated (ID: admin)"
                icon={<ShieldCheck className="size-6 text-amber-600" />}
                trend="Protected"
              />
            </div>

            {/* Quick Actions & Recent Enquiries */}
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Left 2 Cols: Recent Enquiries */}
              <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm border border-slate-200/80">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Latest Buyer Enquiries</h3>
                    <p className="text-xs text-slate-500">Live export requests received through web desk</p>
                  </div>
                  <button
                    onClick={() => setActiveTab("inquiries")}
                    className="text-xs font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1"
                  >
                    View All ({inquiries.length}) →
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {inquiries.slice(0, 4).map((inq) => (
                    <div key={inq.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-slate-900 truncate">{inq.name}</p>
                          <StatusBadge status={inq.status} />
                        </div>
                        <p className="text-xs text-slate-500 truncate mt-0.5">
                          {inq.email} • {inq.phone}
                        </p>
                        <p className="text-xs text-slate-600 italic truncate mt-1 bg-slate-50 p-1.5 rounded">
                          "{inq.message}"
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-[11px] text-slate-400 block">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedInquiry(inq);
                            setActiveTab("inquiries");
                          }}
                          className="mt-1 text-xs font-semibold text-red-600 hover:underline"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Col: Quick Controls */}
              <div className="space-y-6">
                <div className="rounded-2xl bg-gradient-to-br from-[#281512] to-[#1c0f0d] p-6 text-white shadow-lg">
                  <h3 className="text-base font-bold">Quick Operations</h3>
                  <p className="text-xs text-gray-300 mt-1">Export desk shortcuts & data management</p>

                  <div className="mt-5 space-y-2.5">
                    <button
                      onClick={() => {
                        setActiveTab("products");
                        setShowAddProduct(true);
                      }}
                      className="w-full flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 transition shadow"
                    >
                      <Plus className="size-4" />
                      Add New Export Product
                    </button>
                    <button
                      onClick={handleExportCSV}
                      className="w-full flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
                    >
                      <Download className="size-4" />
                      Download Leads as CSV
                    </button>
                    <Link
                      to="/contact"
                      target="_blank"
                      className="w-full flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition"
                    >
                      <ExternalLink className="size-4" />
                      Test Live Contact Form
                    </Link>
                  </div>
                </div>

                {/* Company Details snapshot */}
                <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/80">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Export Desk Info</h4>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <Mail className="size-3.5 text-red-600" />
                      <span>{company.email}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="size-3.5 text-red-600" />
                      <span>{company.phone}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Building className="size-3.5 text-red-600" />
                      <span>{company.address}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 2: INQUIRIES DESK */}
        {/* ==================================================== */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Enquiries & Export Leads</h2>
                <p className="text-xs text-slate-500">
                  Real-time enquiries submitted via website contact form and product quote requests
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm"
                >
                  <Download className="size-3.5" />
                  Export CSV
                </button>
                <button
                  onClick={loadData}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700 shadow-sm"
                >
                  <RefreshCw className="size-3.5" />
                  Refresh
                </button>
              </div>
            </div>

            {/* Filters and Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white p-3 rounded-2xl border border-slate-200">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-2.5 size-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by buyer, email, commodity..."
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
                {(["all", "new", "in_progress", "contacted", "closed"] as const).map((filterVal) => (
                  <button
                    key={filterVal}
                    onClick={() => setInquiryFilter(filterVal)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                      inquiryFilter === filterVal
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {filterVal.replace("_", " ")}
                  </button>
                ))}
              </div>
            </div>

            {/* Inquiries Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Buyer / Contact</th>
                      <th className="px-4 py-3.5">Product Category</th>
                      <th className="px-4 py-3.5">Requirement Preview</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Date</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredInquiries.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                          No enquiries found matching current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-slate-900 text-sm">{inq.name}</p>
                            <p className="text-slate-500 text-[11px]">{inq.email}</p>
                            <p className="text-slate-500 text-[11px]">{inq.phone}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                              {inq.productCategory}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 max-w-xs">
                            <p className="truncate text-slate-700 font-medium">{inq.message}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={inq.status} />
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap text-slate-500">
                            {new Date(inq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setSelectedInquiry(inq)}
                                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200 transition"
                              >
                                View
                              </button>
                              <button
                                onClick={() => handleDeleteInquiry(inq.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition"
                                title="Delete enquiry"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inquiry Details Modal */}
            {selectedInquiry && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
                <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">Enquiry Details</h3>
                      <p className="text-xs text-slate-500">ID: {selectedInquiry.id}</p>
                    </div>
                    <button
                      onClick={() => setSelectedInquiry(null)}
                      className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    >
                      <X className="size-5" />
                    </button>
                  </div>

                  <div className="mt-4 space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl">
                      <div>
                        <span className="font-bold text-slate-400 block uppercase text-[10px]">Buyer Name</span>
                        <span className="font-bold text-slate-900 text-sm">{selectedInquiry.name}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-400 block uppercase text-[10px]">Category</span>
                        <span className="font-semibold text-slate-800">{selectedInquiry.productCategory}</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-400 block uppercase text-[10px]">Email</span>
                        <a href={`mailto:${selectedInquiry.email}`} className="text-red-600 hover:underline">
                          {selectedInquiry.email}
                        </a>
                      </div>
                      <div>
                        <span className="font-bold text-slate-400 block uppercase text-[10px]">Phone</span>
                        <a href={`tel:${selectedInquiry.phone}`} className="text-red-600 hover:underline">
                          {selectedInquiry.phone}
                        </a>
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-700 block mb-1">Message & Requirements:</span>
                      <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 text-slate-800 leading-relaxed">
                        {selectedInquiry.message}
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-700 block mb-1">Change Status:</span>
                      <div className="flex flex-wrap gap-2">
                        {(["new", "in_progress", "contacted", "closed"] as const).map((s) => (
                          <button
                            key={s}
                            onClick={() => handleUpdateStatus(selectedInquiry.id, s)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                              selectedInquiry.status === s
                                ? "bg-slate-900 text-white shadow"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            {s.replace("_", " ")}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
                    <button
                      onClick={() => setSelectedInquiry(null)}
                      className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 3: PRODUCT CATALOG */}
        {/* ==================================================== */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Products Catalog Management</h2>
                <p className="text-xs text-slate-500">
                  Manage agricultural and food commodities showcased across the public portal
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAddProduct(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 shadow-sm"
                >
                  <Plus className="size-4" />
                  Add Product
                </button>
                <button
                  onClick={() => {
                    if (confirm("Reset catalog back to initial default items?")) {
                      adminStore.resetProducts();
                      loadData();
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Reset Defaults
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div key={p.slug} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="h-40 w-full overflow-hidden bg-slate-100 relative">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/images/Whole-Spices.jpg";
                        }}
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-black/60 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                        {p.category}
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-sm text-slate-900">{p.name}</h4>
                      <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {p.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 p-3 flex items-center justify-between bg-slate-50/50">
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      target="_blank"
                      className="text-xs font-bold text-slate-700 hover:text-red-600 inline-flex items-center gap-1"
                    >
                      View Page <ExternalLink className="size-3" />
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(p.slug)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                      title="Remove product"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Product Modal */}
            {showAddProduct && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
                <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="font-bold text-lg text-slate-900">Add New Export Commodity</h3>
                    <button onClick={() => setShowAddProduct(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="size-5" />
                    </button>
                  </div>

                  <form onSubmit={handleAddProduct} className="mt-4 space-y-4 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Product Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Organic Ground Turmeric"
                        value={newProduct.name || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Category *</label>
                      <select
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-red-500"
                      >
                        {categories.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Short Description *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., High curcumin Indian turmeric processed for export."
                        value={newProduct.shortDesc || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, shortDesc: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Image URL</label>
                      <input
                        type="text"
                        placeholder="/images/Whole-Spices.jpg"
                        value={newProduct.image || ""}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowAddProduct(false)}
                        className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-700"
                      >
                        Save Product
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 4: BLOGS & TRADE INSIGHTS */}
        {/* ==================================================== */}
        {activeTab === "blogs" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Trade Insights & Articles</h2>
                <p className="text-xs text-slate-500">Industry analysis, market trends, and import-export guidance</p>
              </div>
              <Link
                to="/blogs"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm"
              >
                <ExternalLink className="size-3.5" />
                View Blog Portal
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="divide-y divide-slate-100">
                {adminStore.getBlogs().map((b) => (
                  <div key={b.slug} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                        {b.category} • {b.readTime}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm mt-0.5">{b.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 max-w-2xl">{b.excerpt}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        to="/blogs/$slug"
                        params={{ slug: b.slug }}
                        target="_blank"
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
                      >
                        Read Post
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* TAB 5: SETTINGS & SECURITY */}
        {/* ==================================================== */}
        {activeTab === "settings" && (
          <div className="max-w-3xl space-y-8">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Admin Account & Security</h2>
              <p className="text-xs text-slate-500">Configure login credentials, desk profiles, and access settings</p>
            </div>

            {settingsMessage && (
              <div
                className={`rounded-2xl p-4 text-xs font-bold flex items-center gap-2 ${
                  settingsMessage.type === "success"
                    ? "border border-emerald-300 bg-emerald-50 text-emerald-800"
                    : "border border-red-300 bg-red-50 text-red-800"
                }`}
              >
                {settingsMessage.type === "success" ? (
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="size-4 shrink-0 text-red-600" />
                )}
                <span>{settingsMessage.text}</span>
              </div>
            )}

            {/* Change Password Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900">Change Admin Password</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Current active Admin ID: <span className="font-mono font-bold text-slate-800">admin</span>
              </p>

              <form onSubmit={handleChangePassword} className="mt-5 space-y-4 max-w-md text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-xs text-slate-800 focus:outline-none focus:border-red-500"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-[#ff0f39] px-6 py-2.5 text-xs font-bold text-white hover:bg-red-700 transition"
                >
                  Update Password
                </button>
              </form>
            </div>

            {/* Current Active Credentials Reference */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <div className="flex items-start gap-3">
                <Lock className="size-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900">
                  <h4 className="font-bold text-sm">System Credentials Information</h4>
                  <p className="mt-1 leading-relaxed">
                    By default, the admin credentials configured for this portal are:
                  </p>
                  <div className="mt-2 space-y-1 font-mono text-[11px] bg-white/80 p-3 rounded-xl border border-amber-200">
                    <div>
                      <span className="font-bold text-slate-600">ID / Username:</span> admin (or admin@samexim.com)
                    </div>
                    <div>
                      <span className="font-bold text-slate-600">Password:</span> Samexim@2026
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// ----------------------------------------------------
// UI Helper Components
// ----------------------------------------------------

function TabButton({
  active,
  onClick,
  icon,
  label,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 whitespace-nowrap px-4 py-3 text-xs font-bold transition-all border-b-2 cursor-pointer ${
        active
          ? "border-red-500 text-white bg-white/5"
          : "border-transparent text-gray-400 hover:text-gray-200 hover:bg-white/5"
      }`}
    >
      {icon}
      <span>{label}</span>
      {badge !== undefined && (
        <span
          className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
            active ? "bg-red-600 text-white" : "bg-white/10 text-gray-300"
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  trend: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-xs border border-slate-200/80 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</span>
        <div className="rounded-xl bg-slate-50 p-2 border border-slate-100">{icon}</div>
      </div>
      <div className="mt-3">
        <div className="text-2xl font-black text-slate-900">{value}</div>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>
      <div className="mt-3 border-t border-slate-100 pt-2 text-[11px] font-semibold text-emerald-600">
        {trend}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Inquiry["status"] }) {
  switch (status) {
    case "new":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-bold text-red-700">
          <span className="size-1.5 rounded-full bg-red-600 animate-pulse" />
          New
        </span>
      );
    case "in_progress":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
          <Clock className="size-3" />
          In Progress
        </span>
      );
    case "contacted":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800">
          <PhoneCall className="size-3" />
          Contacted
        </span>
      );
    case "closed":
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
          <Check className="size-3" />
          Closed
        </span>
      );
  }
}
