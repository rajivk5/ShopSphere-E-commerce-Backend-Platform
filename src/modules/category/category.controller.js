
const categoryService = require("./category.service");

// ============================================
// CREATE CATEGORY
// ============================================

const createCategory = async (req, res) => {
    const category = await categoryService.createCategory(req.body);

    return res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: {
            category
        }
    });
};

// ============================================
// GET ALL CATEGORIES
// ============================================


const getAllCategories = async (req, res) => {
    const result = await categoryService.getAllCategories(
        req.validatedQuery
    );

    return res.status(200).json({
        success: true,
        message: "Categories retrieved successfully",
        data: result
    });
};


// ============================================
// GET CATEGORY BY ID
// ============================================

const getCategoryById = async (req, res) => {
    const { id } = req.params;

    const category = await categoryService.getCategoryById(id);

    return res.status(200).json({
        success: true,
        message: "Category retrieved successfully",
        data: {
            category
        }
    });
};



// ============================================
// UPDATE CATEGORY
// ============================================

const updateCategory = async (req, res) => {
    const { id } = req.params;

    const category = await categoryService.updateCategory(id, req.body);

    return res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data: {
            category
        }
    });
};



// ============================================
// DELETE CATEGORY
// ============================================

const deleteCategory = async (req, res) => {
    const { id } = req.params;

    const category = await categoryService.deleteCategory(id);

    return res.status(200).json({
        success: true,
        message: "Category deleted successfully",
        data: {
            category
        }
    });
};




const updateCategoryStatus = async (req, res) => {
    const { id } = req.params;
    const { isActive } = req.body;

    const category = await categoryService.updateCategoryStatus(
        id,
        isActive
    );

    return res.status(200).json({
        success: true,
        message: `Category ${isActive ? "activated" : "deactivated"} successfully`,
        data: {
            category
        }
    });
};


module.exports = {
     createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
    updateCategoryStatus
};
