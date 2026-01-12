
const { body } = require('express-validator');

const validateData = () => {
    return [body('title')
        .notEmpty().
        withMessage("title required")
        .isLength({ min: 4 }),
    body('price')
        .notEmpty().
        withMessage("price required")]
}


module.exports = { validateData }


