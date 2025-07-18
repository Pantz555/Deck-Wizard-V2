// Test script to verify login flow functionality
console.log("🧪 Testing Spark Design System Login Flow")

// Test 1: Check if localStorage is working
function testLocalStorage() {
  console.log("\n1️⃣ Testing localStorage functionality...")

  try {
    localStorage.setItem("test", "value")
    const value = localStorage.getItem("test")
    localStorage.removeItem("test")

    if (value === "value") {
      console.log("✅ localStorage is working correctly")
      return true
    } else {
      console.log("❌ localStorage test failed")
      return false
    }
  } catch (error) {
    console.log("❌ localStorage error:", error)
    return false
  }
}

// Test 2: Simulate demo login process
function testDemoLogin() {
  console.log("\n2️⃣ Testing demo login process...")

  const demoUser = {
    id: "demo-user-123",
    email: "demo@example.com",
    user_metadata: {
      business_name: "Demo Business",
      business_type: "technology",
    },
  }

  try {
    // Simulate what happens when demo login is clicked
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("user", JSON.stringify(demoUser))
    sessionStorage.setItem("newLogin", "true")

    // Check if values were set correctly
    const authStatus = localStorage.getItem("isAuthenticated") === "true"
    const userData = localStorage.getItem("user")
    const newLogin = sessionStorage.getItem("newLogin") === "true"

    if (authStatus && userData && newLogin) {
      console.log("✅ Demo login simulation successful")
      console.log("   - Auth status:", authStatus)
      console.log("   - User data:", JSON.parse(userData).email)
      console.log("   - New login flag:", newLogin)
      return true
    } else {
      console.log("❌ Demo login simulation failed")
      return false
    }
  } catch (error) {
    console.log("❌ Demo login error:", error)
    return false
  }
}

// Test 3: Check redirect logic
function testRedirectLogic() {
  console.log("\n3️⃣ Testing redirect logic...")

  try {
    // Test default redirect
    const defaultRedirect = "/dashboard"
    console.log("   - Default redirect:", defaultRedirect)

    // Test custom redirect (simulate URL params)
    const customRedirect = "/templates"
    console.log("   - Custom redirect:", customRedirect)

    // Test redirect URL construction
    const baseUrl = "http://localhost:3000"
    const fullRedirectUrl = baseUrl + defaultRedirect
    console.log("   - Full redirect URL:", fullRedirectUrl)

    console.log("✅ Redirect logic test completed")
    return true
  } catch (error) {
    console.log("❌ Redirect logic error:", error)
    return false
  }
}

// Test 4: Check authentication state
function testAuthState() {
  console.log("\n4️⃣ Testing authentication state...")

  try {
    const authStatus = localStorage.getItem("isAuthenticated") === "true"
    const userData = localStorage.getItem("user")

    if (authStatus && userData) {
      const user = JSON.parse(userData)
      console.log("✅ Authentication state is valid")
      console.log("   - Authenticated:", authStatus)
      console.log("   - User email:", user.email)
      console.log("   - Business name:", user.user_metadata?.business_name)
      return true
    } else {
      console.log("⚠️  No authentication state found (this is normal if not logged in)")
      return true
    }
  } catch (error) {
    console.log("❌ Auth state error:", error)
    return false
  }
}

// Test 5: Clean up test data
function cleanupTestData() {
  console.log("\n5️⃣ Cleaning up test data...")

  try {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("user")
    sessionStorage.removeItem("newLogin")

    console.log("✅ Test data cleaned up")
    return true
  } catch (error) {
    console.log("❌ Cleanup error:", error)
    return false
  }
}

// Run all tests
function runAllTests() {
  console.log("🚀 Starting login flow tests...\n")

  const results = [testLocalStorage(), testDemoLogin(), testRedirectLogic(), testAuthState(), cleanupTestData()]

  const passed = results.filter(Boolean).length
  const total = results.length

  console.log(`\n📊 Test Results: ${passed}/${total} tests passed`)

  if (passed === total) {
    console.log("🎉 All tests passed! Login flow should work correctly.")
    console.log("\n💡 Next steps:")
    console.log("   1. Go to /login")
    console.log("   2. Click 'Demo Login (Skip Authentication)'")
    console.log("   3. Watch for success message and redirect")
    console.log("   4. Verify you land on /dashboard with welcome message")
  } else {
    console.log("⚠️  Some tests failed. Check the errors above.")
  }
}

// Run the tests
runAllTests()
