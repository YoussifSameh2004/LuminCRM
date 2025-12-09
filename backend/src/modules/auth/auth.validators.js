import Joi from "joi";

export const requestPasswordResetSchema = Joi.object({
    email: Joi.string().email().required()
        .messages({
            'string.email': 'Please provide a valid email address',
            'any.required': 'Email is required'
        })
});

export const resetPasswordSchema = Joi.object({
    token: Joi.string().required()
        .messages({
            'any.required': 'Reset token is required'
        }),
    newPassword: Joi.string().min(6).required()
        .messages({
            'string.min': 'Password must be at least 6 characters',
            'any.required': 'New password is required'
        })
});
