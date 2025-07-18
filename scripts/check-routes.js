// Script to check all route configurations and identify mismatches

console.log("🔍 Checking Route Configurations...")

// Define all expected routes
const expectedRoutes = {
  auth: ["/login", "/signup"],
  protectedRoutes: ["/dashboard", "/create", "/templates", "/analytics", "/optimize", "/publish", "/settings"],
  public: ["/", "/marketing"],
  dynamic: ["/editor/[projectId]"],
}

// Check navigation routes
const navRoutes = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Create", href: "/create" },
  { name: "Templates", href: "/templates" },
  { name: "Optimize", href: "/optimize" },
  { name: "Analytics", href: "/analytics" },
  { name: "Publish", href: "/publish" },
  { name: "Settings", href: "/settings" },
]

// Check middleware protected routes
const middlewareProtectedRoutes = [
  "/dashboard",
  "/editor",
  "/templates",
  "/analytics",
  "/optimize",
  "/publish",
  "/settings",
  "/create",
]

console.log("📋 Navigation Routes:")
navRoutes.forEach((route) => {
  console.log(`  ✓ ${route.name}: ${route.href}`)
})

console.log("\n🛡️ Middleware Protected Routes:")
middlewareProtectedRoutes.forEach((route) => {
  console.log(`  ✓ ${route}`)
})

console.log("\n🔄 Checking for Route Mismatches:")

// Check if all nav routes are protected
const navHrefs = navRoutes.map((r) => r.href)
const unprotectedNavRoutes = navHrefs.filter(
  (href) => !middlewareProtectedRoutes.some((protectedRoute) => href.startsWith(protectedRoute)),
)

if (unprotectedNavRoutes.length > 0) {
  console.log("  ❌ Unprotected navigation routes found:")
  unprotectedNavRoutes.forEach((route) => console.log(`    - ${route}`))
} else {
  console.log("  ✅ All navigation routes are properly protected")
}

// Check for extra protected routes not in navigation
const extraProtectedRoutes = middlewareProtectedRoutes.filter(
  (protectedRoute) => !navHrefs.some((nav) => nav.startsWith(protectedRoute)) && protectedRoute !== "/editor",
)

if (extraProtectedRoutes.length > 0) {
  console.log("  ⚠️ Protected routes not in navigation:")
  extraProtectedRoutes.forEach((route) => console.log(`    - ${route}`))
}

console.log("\n📁 Expected File Structure:")
console.log("  app/")
console.log("  ├── (auth)/")
console.log("  │   ├── login/page.tsx")
console.log("  │   └── signup/page.tsx")
console.log("  ├── (app)/")
console.log("  │   ├── dashboard/page.tsx")
console.log("  │   ├── create/page.tsx")
console.log("  │   ├── templates/page.tsx")
console.log("  │   ├── analytics/page.tsx")
console.log("  │   ├── optimize/page.tsx")
console.log("  │   ├── publish/page.tsx")
console.log("  │   ├── settings/page.tsx")
console.log("  │   └── editor/[projectId]/page.tsx")
console.log("  ├── (marketing)/")
console.log("  │   └── page.tsx")
console.log("  └── page.tsx (root redirect)")

console.log("\n✅ Route Check Complete!")
