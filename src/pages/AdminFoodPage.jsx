
import { useEffect, useState } from 'react';
import {
    getAllFoodItems,
    uploadFoodImage,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem,
    deleteFoodImage,
} from '../services/foodService';

function AdminFoodPage() {
    const [foodItems, setFoodItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState('');
    const [imagePreview, setImagePreview] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [selectedFood, setSelectedFood] = useState(null);

    const [deletingId, setDeletingId] = useState(null);
    const [foodToDelete, setFoodToDelete] = useState(null);
    const [deleteMessage, setDeleteMessage] = useState('');
    const [deleteError, setDeleteError] = useState('');

    const initialFormData = {
        name: '',
        description: '',
        price: '',
        category: '',
        is_available: true,
    };

    const [formData, setFormData] = useState(initialFormData);

    const fetchFoodItems = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await getAllFoodItems();
            setFoodItems(data);
        } catch (err) {
            console.error('Error fetching food items:', err);
            setError('Unable to load food items. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFoodItems();
    }, []);

    const resetForm = () => {
        setFormData(initialFormData);
        setImageFile(null);
        setImagePreview('');
        setSelectedFood(null);
        setFormError('');
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((current) => ({
            ...current,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
        ];

        if (!allowedTypes.includes(file.type)) {
            setFormError('Only JPG, PNG and WEBP images are allowed.');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setFormError('Image size must not exceed 5 MB.');
            e.target.value = '';
            return;
        }

        setFormError('');
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const openAddForm = () => {
        resetForm();
        setShowForm(true);
    };

    const openEditForm = (food) => {
        resetForm();

        setSelectedFood(food);

        setFormData({
            name: food.name || '',
            description: food.description || '',
            price: food.price || '',
            category: food.category || '',
            is_available: food.is_available,
        });

        setImagePreview(food.image_url || '');
        setShowForm(true);
    };

    const handleSaveFood = async (e) => {
        e.preventDefault();

        let uploadedImageUrl = null;

        try {
            setSaving(true);
            setFormError('');

            const price = Number(formData.price);

            if (!formData.name.trim()) {
                throw new Error('Please enter a food name.');
            }

            if (!formData.category.trim()) {
                throw new Error('Please enter a food category.');
            }

            if (!Number.isFinite(price) || price <= 0) {
                throw new Error('Please enter a valid price greater than zero.');
            }

            let imageUrl = selectedFood?.image_url || '';

            // Upload a new image only when one has been selected.
            if (imageFile) {
                const uploaded = await uploadFoodImage(imageFile);
                uploadedImageUrl = uploaded.imageUrl;
                imageUrl = uploaded.imageUrl;
            }

            const foodData = {
                name: formData.name.trim(),
                description: formData.description.trim(),
                price,
                category: formData.category.trim(),
                is_available: formData.is_available,
                image_url: imageUrl,
            };

            if (selectedFood) {
                await updateFoodItem(selectedFood.id, foodData);

                // Remove the old image only after the update succeeds.
                if (imageFile && selectedFood.image_url) {
                    await deleteFoodImage(selectedFood.image_url);
                }
            } else {
                if (!imageFile) {
                    throw new Error('Please select a food image.');
                }

                await createFoodItem(foodData);
            }

            await fetchFoodItems();

            resetForm();
            setShowForm(false);
        } catch (err) {
            console.error('Error saving food item:', err);

            // Clean up a newly uploaded image if saving the food item failed.
            if (uploadedImageUrl) {
                await deleteFoodImage(uploadedImageUrl);
            }

            setFormError(err.message || 'Unable to save food item.');
        } finally {
            setSaving(false);
        }
    };

    // Delete food item
    const handleDeleteFood = async () => {
        if (!foodToDelete) return;

        try {
            setDeletingId(foodToDelete.id);
            setDeleteMessage('');
            setDeleteError('');

            const result = await deleteFoodItem(foodToDelete.id);

            if (result.deleted) {
                await deleteFoodImage(foodToDelete.image_url);
                setDeleteMessage('Food item deleted successfully.');
            } else if (result.archived) {
                setDeleteMessage(
                    'This food item is linked to an order. It has been marked unavailable to preserve order history.'
                );
            }

            await fetchFoodItems();
        } catch (err) {
            console.error('Error deleting food item:', err);
            setDeleteError(err.message || 'Unable to delete food item.');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF6F0] px-4 py-8 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Add / Edit Food Modal */}
                {showForm && (
                    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">

                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">
                                    {selectedFood ? 'Edit Food' : 'Add New Food'}
                                </h2>

                                <button
                                    type="button"
                                    onClick={() => {
                                        resetForm();
                                        setShowForm(false);
                                    }}
                                    disabled={saving}
                                    className="text-gray-500 hover:text-gray-800 text-2xl"
                                >
                                    &times;
                                </button>
                            </div>

                            <form onSubmit={handleSaveFood} className="space-y-4">

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Food Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full border rounded-lg p-3"
                                        placeholder="e.g. Chicken Burger"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        required
                                        rows="3"
                                        className="w-full border rounded-lg p-3"
                                        placeholder="Describe the food..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Price (GMD)
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        min="0.01"
                                        step="0.01"
                                        required
                                        className="w-full border rounded-lg p-3"
                                        placeholder="e.g. 250"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Category
                                    </label>

                                    <input
                                        type="text"
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full border rounded-lg p-3"
                                        placeholder="e.g. Burgers"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Food Image
                                    </label>

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={handleImageChange}
                                        required={!selectedFood}
                                        className="w-full border rounded-lg p-3"
                                    />

                                    {imagePreview && (
                                        <img
                                            src={imagePreview}
                                            alt="Food preview"
                                            className="mt-3 w-32 h-32 rounded-lg object-cover"
                                        />
                                    )}

                                    {selectedFood && (
                                        <p className="text-xs text-gray-500 mt-2">
                                            Leave empty to keep the existing image.
                                        </p>
                                    )}
                                </div>

                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="is_available"
                                        checked={formData.is_available}
                                        onChange={handleInputChange}
                                    />

                                    <span className="text-sm text-gray-700">
                                        Available to customers
                                    </span>
                                </label>

                                {formError && (
                                    <p className="text-sm text-red-600">
                                        {formError}
                                    </p>
                                )}

                                <div className="flex gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            resetForm();
                                            setShowForm(false);
                                        }}
                                        disabled={saving}
                                        className="flex-1 border rounded-lg py-3"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="flex-1 bg-orange-500 text-white rounded-lg py-3 font-medium hover:bg-orange-600 disabled:opacity-50"
                                    >
                                        {saving
                                            ? 'Saving...'
                                            : selectedFood
                                                ? 'Update Food'
                                                : 'Add Food'}
                                    </button>
                                </div>

                            </form>
                        </div>
                    </div>
                )}

                {/* Delete Food Confirmation Modal */}
                {foodToDelete && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-4">
                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                                <span className="text-2xl font-bold text-red-600">!</span>
                            </div>

                            <h2 className="text-xl font-bold text-gray-900">
                                Delete Food Item?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-600">
                                Are you sure you want to delete
                                <span className="font-semibold text-gray-900">
                                    {' '}{foodToDelete.name}
                                </span>
                                ?
                                This action may permanently remove the food item.
                            </p>

                            {deleteMessage && (
                                <p className="mt-4 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                                    {deleteMessage}
                                </p>
                            )}

                            {deleteError && (
                                <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                    {deleteError}
                                </p>
                            )}

                            <div className="mt-7 flex justify-end gap-3">

                                {!deleteMessage && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFoodToDelete(null);
                                            setDeleteError('');
                                        }}
                                        disabled={deletingId !== null}
                                        className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
                                    >
                                        Cancel
                                    </button>
                                )}

                                {deleteMessage ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFoodToDelete(null);
                                            setDeleteMessage('');
                                            setDeleteError('');
                                        }}
                                        className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition"
                                    >
                                        Close
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleDeleteFood}
                                        disabled={deletingId !== null}
                                        className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {deletingId !== null ? 'Deleting...' : 'Delete Food'}
                                    </button>
                                )}

                            </div>
                        </div>
                    </div>
                )}

                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Food Management
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manage meals displayed in your Foodie menu.
                        </p>
                    </div>

                    <button
                        onClick={openAddForm}
                        className="inline-flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold shadow-sm hover:bg-orange-600 hover:shadow-md transition duration-200"
                    >
                        Add New Food
                    </button>
                </div>

                {/* Food Items Table */}
                {loading ? (
                    <p className="text-gray-600">Loading food items...</p>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : foodItems.length === 0 ? (
                    <div className="bg-white rounded-xl p-8 text-center shadow-sm">
                        <p className="text-gray-500">No food items found.</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-[#E7E1D8] shadow-sm overflow-hidden">
                        <div className="px-6 py-5 border-b border-[#E7E1D8]">
                            <h2 className="text-lg font-bold text-gray-800">
                                All Food Items ({foodItems.length})
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1000px] text-left">
                                <thead className="bg-[#F5EEE5] text-gray-700 text-sm uppercase tracking-wider">
                                    <tr>
                                        <th className="p-4">Image</th>
                                        <th className="p-4">Food Name</th>
                                        <th className="p-4">Price</th>
                                        <th className="p-4">Category</th>
                                        <th className="p-4">Availability</th>
                                        <th className="p-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {foodItems.map((food) => (
                                        <tr
                                            key={food.id}
                                            className="border-t border-[#F0EBE4] text-sm hover:bg-[#FAF6F0] transition-colors duration-200"
                                        >
                                            <td className="p-4">
                                                {food.image_url ? (
                                                    <img
                                                        src={food.image_url}
                                                        alt={food.name}
                                                        className="w-14 h-14 rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-400">
                                                        No image
                                                    </div>
                                                )}
                                            </td>

                                            <td className="p-4 font-semibold text-gray-800">
                                                {food.name}
                                            </td>

                                            <td className="p-4 font-semibold whitespace-nowrap">
                                                D{Number(food.price).toFixed(2)}
                                            </td>

                                            <td className="p-4">
                                                {food.category || 'Uncategorized'}
                                            </td>

                                            <td className="p-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        food.is_available
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-red-100 text-red-700'
                                                    }`}
                                                >
                                                    {food.is_available
                                                        ? 'Available'
                                                        : 'Unavailable'}
                                                </span>
                                            </td>

                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => openEditForm(food)}
                                                        className="px-3 py-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setFoodToDelete(food);
                                                            setDeleteMessage('');
                                                            setDeleteError('');
                                                        }}
                                                        disabled={deletingId === food.id}
                                                        className="px-3 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 font-medium disabled:opacity-50"
                                                    >
                                                        {deletingId === food.id
                                                            ? 'Deleting...'
                                                            : 'Delete'}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default AdminFoodPage;
