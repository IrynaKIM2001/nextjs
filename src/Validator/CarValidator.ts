import Joi from "joi";


export const CarValidator = Joi.object({
    brand: Joi.string().min(2).max(20).required().messages({
        'string.empty': 'Бренд є обовязковим',
        'string.min': 'Бренд має містити щонайменше 2 символи',
    }),
    price: Joi.number().min(0).required().messages({
        'number.base': 'Ціна має бути числом',
        'number.min': 'Ціна не може бути відємною',
    }),
    year: Joi.number().integer().min(1980).max(new Date().getFullYear()).required().messages({
        'number.min': 'Рік не може бути раніше 1980',
        'number.max': 'Упс, цей рік ще не настав',
        'number.base': 'Рік має бути числом',
    }),
});