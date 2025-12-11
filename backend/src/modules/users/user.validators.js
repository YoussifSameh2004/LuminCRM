import Joi from "joi";

export const updateRoleSchema = Joi.object({
    roleId: Joi.number().integer().min(1).required()
        .messages({
            'number.base': 'Role ID must be a number',
            'number.min': 'Invalid role ID',
            'any.required': 'Role ID is required'
        })
});

export const updateStatusSchema = Joi.object({
    isActive: Joi.boolean().required()
        .messages({
            'boolean.base': 'Status must be a boolean',
            'any.required': 'Status is required'
        })
});

export const updateProfileSchema = Joi.object({
    fullName: Joi.string().min(2).max(150).optional()
        .messages({
            'string.min': 'Full name must be at least 2 characters',
            'string.max': 'Full name must not exceed 150 characters'
        }),
    email: Joi.string().email().max(150).optional()
        .messages({
            'string.email': 'Please provide a valid email address',
            'string.max': 'Email must not exceed 150 characters'
        })
}).min(1).messages({
    'object.min': 'At least one field must be provided'
});

export const inviteUserSchema = Joi.object({
    email: Joi.string().email().max(150).required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'string.max': 'Email must not exceed 150 characters',
            'any.required': 'Email is required'
        }),
    roleId: Joi.number().integer().min(1).required()
        .messages({
            'number.base': 'Role ID must be a number',
            'number.min': 'Invalid role ID',
            'any.required': 'Role ID is required'
        }),
    companyId: Joi.number().integer().min(1).optional() // For Super Admin override
});
