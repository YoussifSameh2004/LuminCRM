import { createCompany, findAllCompanies, findCompanyById } from "./companies.repository.js";

export async function createCompanyService(name) {
    return await createCompany({ name });
}

export async function getAllCompaniesService() {
    return await findAllCompanies();
}

export async function getCompanyByIdService(id) {
    return await findCompanyById(id);
}
