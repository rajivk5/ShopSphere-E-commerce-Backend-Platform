
const mongoose = require("mongoose");

const Category = require("./category.model");
const ApiError = require("../../utils/ApiError");

// Generate URL-friendly slug from category name
const generateSlug = (name) => {
    return name
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

// Create category
const createCategory = async (categoryData) => {
    const {
        name,
        description,
        parentCategory,
        sortOrder
    } = categoryData;

    const slug = generateSlug(name);

    if (!slug) {
        throw new ApiError(400, "Invalid category name");
    }

    // Validate parent category
    if (parentCategory) {
        if (!mongoose.isValidObjectId(parentCategory)) {
            throw new ApiError(400, "Invalid parent category ID");
        }

        const parent = await Category.findById(parentCategory);

        if (!parent) {
            throw new ApiError(404, "Parent category not found");
        }

        if (!parent.isActive) {
            throw new ApiError(400, "Parent category is inactive");
        }
    }

    try {
        return await Category.create({
            name,
            slug,
            description,
            parentCategory: parentCategory || null,
            sortOrder
        });
    } catch (error) {
        if (error.code === 11000) {
            throw new ApiError(
                409,
                "A category with this name or slug already exists"
            );
        }

        throw error;
    }
};

// Get category by ID
const getCategoryById = async (categoryId) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId)
        .populate("parentCategory", "name slug");

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    return category;
};

// Get all categories

const getAllCategories = async (query) => {
    const {
        page,
        limit,
        search,
        isActive,
        parentCategory,
        sortBy,
        order
    } = query;

    const filter = {};

    // Search by category name
    if (search) {
        filter.name = {
            $regex: search,
            $options: "i"
        };
    }

    // Filter by active status
    if (isActive !== undefined) {
        filter.isActive = isActive;
    }

    // Filter by parent category
    if (parentCategory) {
        filter.parentCategory = parentCategory;
    }

    const skip = (page - 1) * limit;

    const sort = {
        [sortBy]: order === "desc" ? -1 : 1
    };

    const [categories, totalCategories] = await Promise.all([
        Category.find(filter)
            .populate("parentCategory", "name slug")
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean(),

        Category.countDocuments(filter)
    ]);

    return {
        categories,
        pagination: {
            currentPage: page,
            limit,
            totalCategories,
            totalPages: Math.ceil(totalCategories / limit),
            hasNextPage: page * limit < totalCategories,
            hasPreviousPage: page > 1
        }
    };
};


// Update category
const updateCategory = async (categoryId, updateData) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId);

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    // Update name and regenerate slug
    if (updateData.name !== undefined) {
        const slug = generateSlug(updateData.name);

        if (!slug) {
            throw new ApiError(400, "Invalid category name");
        }

        category.name = updateData.name;
        category.slug = slug;
    }

    // Update parent category
    if (updateData.parentCategory !== undefined) {
        const newParentId = updateData.parentCategory;

        // Allow converting a subcategory into a root category
        if (newParentId === null) {
            category.parentCategory = null;
        } else {
            if (!mongoose.isValidObjectId(newParentId)) {
                throw new ApiError(400, "Invalid parent category ID");
            }

            let parent = await Category.findById(newParentId);

            if (!parent) {
                throw new ApiError(404, "Parent category not found");
            }

            if (!parent.isActive) {
                throw new ApiError(400, "Parent category is inactive");
            }

            // Prevent self-parenting and circular hierarchy
            const visited = new Set();

            while (parent) {
                const parentId = parent._id.toString();

                if (parentId === category._id.toString()) {
                    throw new ApiError(
                        400,
                        "Cannot assign a child category as the parent"
                    );
                }

                if (visited.has(parentId)) {
                    throw new ApiError(
                        400,
                        "Invalid category hierarchy detected"
                    );
                }

                visited.add(parentId);

                if (!parent.parentCategory) {
                    break;
                }

                parent = await Category.findById(parent.parentCategory);
            }

            category.parentCategory = newParentId;
        }
    }

    // Update description
    if (updateData.description !== undefined) {
        category.description = updateData.description;
    }

    // Update sorting order
    if (updateData.sortOrder !== undefined) {
        category.sortOrder = updateData.sortOrder;
    }

    try {
        return await category.save();
    } catch (error) {
        if (error.code === 11000) {
            throw new ApiError(
                409,
                "A category with this name or slug already exists"
            );
        }

        throw error;
    }
};



// Delete category
const deleteCategory = async (categoryId) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId);

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    // Check whether this category has child categories
    const childCategoryExists = await Category.exists({
        parentCategory: categoryId
    });

    if (childCategoryExists) {
        throw new ApiError(
            409,
            "Cannot delete this category because it has child categories"
        );
    }

    await Category.findByIdAndDelete(categoryId);

    return category;
};



const updateCategoryStatus = async (categoryId, isActive) => {
    if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }

    const category = await Category.findById(categoryId);

    if (!category) {
        throw new ApiError(404, "Category not found");
    }

    // No update needed if status is already the requested value
    if (category.isActive === isActive) {
        return category;
    }

    // Before activation, ensure the parent is active
    if (isActive && category.parentCategory) {
        const parent = await Category.findById(category.parentCategory);

        if (!parent) {
            throw new ApiError(404, "Parent category not found");
        }

        if (!parent.isActive) {
            throw new ApiError(
                400,
                "Cannot activate category because its parent is inactive"
            );
        }
    }

    // Before deactivation, check for active child categories
    if (!isActive) {
        const activeChildExists = await Category.exists({
            parentCategory: categoryId,
            isActive: true
        });

        if (activeChildExists) {
            throw new ApiError(
                409,
                "Cannot deactivate category while active child categories exist"
            );
        }
    }

    category.isActive = isActive;

    return await category.save();
};


module.exports = {
    createCategory,
    getCategoryById,
    getAllCategories,
    updateCategory,
    deleteCategory,
    updateCategoryStatus
};
