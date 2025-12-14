import { createCompanyService, getAllCompaniesService, getCompanyByIdService } from "./companies.service.js";
import * as companiesService from "./companies.service.js";

export async function createCompanyController(req, res, next) {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Company name is required" });
        }
        const company = await createCompanyService(name);
        res.status(201).json(company);
    } catch (err) {
        next(err);
    }
}

export async function getAllCompaniesController(req, res, next) {
    try {
        const companies = await getAllCompaniesService();
        res.json(companies);
    } catch (err) {
        next(err);
    }
}

export async function getCompanyByIdController(req, res, next) {
    try {
        const { id } = req.params;
        const company = await getCompanyByIdService(id);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        res.json(company);
    } catch (err) {
        next(err);
    }
}

export async function updateCompanyController(req, res, next) {
    try {
        const { id } = req.params;
        const updates = req.body; // { name, isActive }
        const company = await companiesService.updateCompanyService(id, updates);
        res.json(company);
    } catch (err) {
        next(err);
    }
}

export async function deleteCompanyController(req, res, next) {
    try {
        const { id } = req.params;
        await companiesService.deleteCompanyService(id);
        res.status(204).send();
    } catch (err) {
        next(err);
    }
}
