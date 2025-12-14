import * as repo from "./companies.repository.js";

export async function createCompanyService(name) {
    // Check uniqueness
    const existing = await repo.findCompanyByName(name);
    if (existing) {
        const error = new Error("Company name already exists");
        error.status = 400;
        throw error;
    }
    return await repo.createCompany({ name });
}

export async function getAllCompaniesService() {
    return await repo.findAllCompanies();
}

export async function getCompanyByIdService(id) {
    return await repo.findCompanyById(id);
}

export async function updateCompanyService(id, updates) {
    const company = await repo.findCompanyById(id);
    if (!company) {
        const error = new Error("Company not found");
        error.status = 404;
        throw error;
    }

    if (updates.name && updates.name !== company.name) {
        const existing = await repo.findCompanyByName(updates.name);
        if (existing) {
            const error = new Error("Company name already exists");
            error.status = 400;
            throw error;
        }
    }

    return await repo.updateCompany(id, updates);
}

export async function deleteCompanyService(id) {
    const company = await repo.findCompanyById(id);
    if (!company) {
        const error = new Error("Company not found");
        error.status = 404;
        throw error;
    }

    // Safety: Unlink all users from this company first to avoid FK constraint violation
    await repo.unlinkUsersFromCompany(id);

    return await repo.deleteCompany(id);
}
