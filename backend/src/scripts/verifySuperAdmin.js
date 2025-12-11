
const API_URL = "http://localhost:5000/api";

const SUPER_ADMIN = {
    email: "superadmin@zedny.com",
    password: "SuperAdmin@123",
};

async function verify() {
    try {
        console.log("1. Logging in as Super Admin...");
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(SUPER_ADMIN)
        });

        if (!loginRes.ok) throw new Error(`Login failed: ${loginRes.statusText}`);

        const loginData = await loginRes.json();
        const { accessToken, user } = loginData.user ? loginData : { accessToken: loginData.accessToken, user: loginData.user };

        if (!accessToken) throw new Error("Access token missing");
        if (user.role !== "SUPER_ADMIN") throw new Error("Role is not SUPER_ADMIN");

        console.log("✅ Login successful");

        console.log("2. Listing Companies...");
        const companiesRes = await fetch(`${API_URL}/companies`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (!companiesRes.ok) throw new Error(`List Companies failed: ${companiesRes.statusText}`);

        const companies = await companiesRes.json();
        console.log(`✅ Loaded ${companies.length} companies`);

        const defaultCompany = companies.find(c => c.name === "Default Company");
        if (!defaultCompany) throw new Error("Default Company not found");

        console.log("3. Listing Users (All)...");
        const usersRes = await fetch(`${API_URL}/users?companyId=1`, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (!usersRes.ok) throw new Error(`List Users failed: ${usersRes.statusText}`);

        const usersData = await usersRes.json();
        console.log(`✅ Loaded ${usersData.users.length} users for Company 1`);

        // Create a new company
        console.log("4. Creating new company...");
        const newCompanyRes = await fetch(`${API_URL}/companies`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`
            },
            body: JSON.stringify({ name: "Test Corp" })
        });

        if (!newCompanyRes.ok) throw new Error(`Create Company failed: ${newCompanyRes.statusText}`);

        const newCompany = await newCompanyRes.json();
        console.log("✅ Created company:", newCompany.name);

        console.log("✅ Verification Complete!");
    } catch (err) {
        console.error("❌ Verification Failed", err.message);
        process.exit(1);
    }
}

verify();
