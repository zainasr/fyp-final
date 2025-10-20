'use client';

import { useState, useEffect } from 'react';

interface Store {
  id: number;
  name: string;
  domain: string;
  description?: string;
}

interface DiscountCoupon {
  id: number;
  store_id: number;
  coupon_code: string;
  coupon_name: string;
  description?: string;
  discount_type: 'percentage' | 'fixed_amount' | 'free_shipping';
  discount_value: number;
  minimum_order_amount: number;
  maximum_discount_amount?: number;
  usage_limit?: number;
  usage_count: number;
  usage_limit_per_customer: number;
  valid_from: string;
  valid_until: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface FormData {
  coupon_code: string;
  coupon_name: string;
  description: string;
  discount_type: 'percentage' | 'fixed_amount' | 'free_shipping';
  discount_value: string;
  minimum_order_amount: string;
  maximum_discount_amount: string;
  usage_limit: string;
  usage_limit_per_customer: string;
  valid_from: string;
  valid_until: string;
  is_active: boolean;
}

interface AdminDiscountsProps {
  storeId: number;
  store: Store;
}

export default function AdminDiscounts({ storeId, store }: AdminDiscountsProps) {
  const [discounts, setDiscounts] = useState<DiscountCoupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<DiscountCoupon | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [discountToDelete, setDiscountToDelete] = useState<DiscountCoupon | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<FormData>({
    coupon_code: '',
    coupon_name: '',
    description: '',
    discount_type: 'percentage',
    discount_value: '',
    minimum_order_amount: '0',
    maximum_discount_amount: '',
    usage_limit: '',
    usage_limit_per_customer: '1',
    valid_from: '',
    valid_until: '',
    is_active: true
  });

  // Fetch discounts
  const fetchDiscounts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter !== 'all' && { status: statusFilter }),
        ...(typeFilter !== 'all' && { type: typeFilter })
      });

      const response = await fetch(`/api/stores/${storeId}/discounts?${params}`);
      const data = await response.json();

      if (response.ok) {
        setDiscounts(data.discounts);
        setTotalPages(data.pagination.totalPages);
      } else {
        setErrorMessage(data.error || 'Failed to fetch discounts');
      }
    } catch (error) {
      setErrorMessage('Failed to fetch discounts');
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setErrorMessage('');

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      const url = editingDiscount 
        ? `/api/stores/${storeId}/discounts/${editingDiscount.id}`
        : `/api/stores/${storeId}/discounts`;
      
      const method = editingDiscount ? 'PUT' : 'POST';
      
      const submitData = {
        ...formData,
        discount_value: parseFloat(formData.discount_value),
        minimum_order_amount: parseFloat(formData.minimum_order_amount) || 0,
        maximum_discount_amount: formData.maximum_discount_amount ? parseFloat(formData.maximum_discount_amount) : null,
        usage_limit: formData.usage_limit ? parseInt(formData.usage_limit) : null,
        usage_limit_per_customer: parseInt(formData.usage_limit_per_customer) || 1
      };

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(editingDiscount ? 'Discount updated successfully!' : 'Discount created successfully!');
        resetForm();
        fetchDiscounts();
      } else {
        setErrorMessage(data.error || 'Failed to save discount');
      }
    } catch (error) {
      setErrorMessage('Failed to save discount');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!discountToDelete) return;
    
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/stores/${storeId}/discounts/${discountToDelete.id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(data.message || 'Discount deleted successfully!');
        setShowDeleteModal(false);
        setDiscountToDelete(null);
        fetchDiscounts();
      } else {
        setErrorMessage(data.error || 'Failed to delete discount');
      }
    } catch (error) {
      setErrorMessage('Failed to delete discount');
    } finally {
      setIsDeleting(false);
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.coupon_code.trim()) {
      newErrors.coupon_code = 'Coupon code is required';
    } else if (!/^[A-Z0-9_-]+$/i.test(formData.coupon_code)) {
      newErrors.coupon_code = 'Coupon code can only contain letters, numbers, hyphens, and underscores';
    }

    if (!formData.coupon_name.trim()) {
      newErrors.coupon_name = 'Coupon name is required';
    }

    if (!formData.discount_value || parseFloat(formData.discount_value) <= 0) {
      newErrors.discount_value = 'Discount value must be greater than 0';
    } else if (formData.discount_type === 'percentage' && parseFloat(formData.discount_value) > 100) {
      newErrors.discount_value = 'Percentage discount cannot exceed 100%';
    }

    if (!formData.valid_from) {
      newErrors.valid_from = 'Valid from date is required';
    }

    if (!formData.valid_until) {
      newErrors.valid_until = 'Valid until date is required';
    } else if (formData.valid_from && new Date(formData.valid_until) <= new Date(formData.valid_from)) {
      newErrors.valid_until = 'Valid until date must be after valid from date';
    }

    if (formData.minimum_order_amount && parseFloat(formData.minimum_order_amount) < 0) {
      newErrors.minimum_order_amount = 'Minimum order amount cannot be negative';
    }

    if (formData.maximum_discount_amount && parseFloat(formData.maximum_discount_amount) <= 0) {
      newErrors.maximum_discount_amount = 'Maximum discount amount must be greater than 0';
    }

    if (formData.usage_limit && parseInt(formData.usage_limit) <= 0) {
      newErrors.usage_limit = 'Usage limit must be greater than 0';
    }

    if (parseInt(formData.usage_limit_per_customer) <= 0) {
      newErrors.usage_limit_per_customer = 'Usage limit per customer must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      coupon_code: '',
      coupon_name: '',
      description: '',
      discount_type: 'percentage',
      discount_value: '',
      minimum_order_amount: '0',
      maximum_discount_amount: '',
      usage_limit: '',
      usage_limit_per_customer: '1',
      valid_from: '',
      valid_until: '',
      is_active: true
    });
    setShowAddForm(false);
    setEditingDiscount(null);
    setErrors({});
    setIsSubmitting(false);
    setSuccessMessage('');
    setErrorMessage('');
  };

  // Handle edit
  const handleEdit = (discount: DiscountCoupon) => {
    setFormData({
      coupon_code: discount.coupon_code,
      coupon_name: discount.coupon_name,
      description: discount.description || '',
      discount_type: discount.discount_type,
      discount_value: discount.discount_value.toString(),
      minimum_order_amount: discount.minimum_order_amount.toString(),
      maximum_discount_amount: discount.maximum_discount_amount?.toString() || '',
      usage_limit: discount.usage_limit?.toString() || '',
      usage_limit_per_customer: discount.usage_limit_per_customer.toString(),
      valid_from: discount.valid_from.split('T')[0],
      valid_until: discount.valid_until.split('T')[0],
      is_active: discount.is_active
    });
    setEditingDiscount(discount);
    setShowAddForm(true);
  };

  // Handle delete click
  const handleDeleteClick = (discount: DiscountCoupon) => {
    setDiscountToDelete(discount);
    setShowDeleteModal(true);
  };

  // Format discount value for display
  const formatDiscountValue = (discount: DiscountCoupon) => {
    if (discount.discount_type === 'percentage') {
      return `${discount.discount_value}%`;
    } else if (discount.discount_type === 'fixed_amount') {
      return `$${Number(discount.discount_value).toFixed(2)}`;
    } else {
      return 'Free Shipping';
    }
  };

  // Get status badge
  const getStatusBadge = (discount: DiscountCoupon) => {
    const now = new Date();
    const validUntil = new Date(discount.valid_until);
    const validFrom = new Date(discount.valid_from);

    if (!discount.is_active) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">Inactive</span>;
    } else if (validUntil < now) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">Expired</span>;
    } else if (validFrom > now) {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">Scheduled</span>;
    } else {
      return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">Active</span>;
    }
  };

  useEffect(() => {
    fetchDiscounts();
  }, [storeId, currentPage, searchTerm, statusFilter, typeFilter]);

  useEffect(() => {
    if (successMessage || errorMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
        setErrorMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, errorMessage]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Discount Coupons</h1>
          <p className="text-gray-600">Create and manage discount coupons for your store</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create Coupon</span>
        </button>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          {successMessage}
        </div>
      )}
      {errorMessage && (
         <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
           {errorMessage}
         </div>
       )}

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow border p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search coupons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
               className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
               title="Filter by status"
               aria-label="Filter discounts by status"
             >
               <option value="all">All Status</option>
               <option value="active">Active</option>
               <option value="inactive">Inactive</option>
               <option value="expired">Expired</option>
             </select>
             <select
               value={typeFilter}
               onChange={(e) => setTypeFilter(e.target.value)}
               className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
               title="Filter by type"
               aria-label="Filter discounts by type"
             >
               <option value="all">All Types</option>
               <option value="percentage">Percentage</option>
               <option value="fixed_amount">Fixed Amount</option>
               <option value="free_shipping">Free Shipping</option>
             </select>
          </div>
        </div>

        {/* Discounts List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : discounts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No discount coupons found</h3>
            <p className="text-gray-600 mb-4">Get started by creating your first discount coupon.</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Coupon
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {discounts.map((discount) => (
              <div key={discount.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{discount.coupon_name}</h3>
                      <span className="text-sm font-mono bg-gray-100 text-gray-800 px-2 py-1 rounded">
                        {discount.coupon_code}
                      </span>
                      {getStatusBadge(discount)}
                    </div>
                    {discount.description && (
                      <p className="text-gray-600 mb-3">{discount.description}</p>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Discount:</span>
                        <div className="font-semibold text-blue-600">{formatDiscountValue(discount)}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Min Order:</span>
                        <div className="font-semibold">${Number(discount.minimum_order_amount).toFixed(2)}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Usage:</span>
                        <div className="font-semibold">
                          {discount.usage_count}/{discount.usage_limit || '∞'}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500">Valid Until:</span>
                        <div className="font-semibold">
                          {new Date(discount.valid_until).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(discount)}
                      className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                      title="Edit discount"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDeleteClick(discount)}
                      className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
                      title="Delete discount"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex space-x-2">
               <button
                 onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                 disabled={currentPage === 1}
                 className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                 title="Go to previous page"
                 aria-label="Go to previous page"
               >
                 Previous
               </button>
               <button
                 onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                 disabled={currentPage === totalPages}
                 className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                 title="Go to next page"
                 aria-label="Go to next page"
               >
                 Next
               </button>
             </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && discountToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Delete Discount Coupon</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete the coupon "{discountToDelete.coupon_code}"? 
              {discountToDelete.usage_count > 0 
                ? 'This coupon has been used and will be deactivated instead of deleted.' 
                : 'This action cannot be undone.'}
            </p>
            <div className="flex justify-end space-x-3">
               <button
                 onClick={() => setShowDeleteModal(false)}
                 className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                 title="Cancel deletion"
                 aria-label="Cancel deletion"
               >
                 Cancel
               </button>
               <button
                 onClick={handleDelete}
                 disabled={isDeleting}
                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                 title="Confirm deletion"
                 aria-label="Confirm deletion"
               >
                 {isDeleting ? (
                   <>
                     <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" fill="none" viewBox="0 0 24 24">
                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                       <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                     Deleting...
                   </>
                 ) : (
                   'Delete'
                 )}
               </button>
             </div>
          </div>
        </div>
      )}

      {/* Add/Edit Discount Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[95vh] overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {editingDiscount ? 'Edit Discount Coupon' : 'Create New Discount Coupon'}
                  </h2>
                  <p className="text-blue-100 mt-1">
                    {editingDiscount ? 'Update coupon information' : 'Create a new discount coupon for your store'}
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="text-white hover:text-blue-200 transition-colors"
                  title="Close"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto max-h-[calc(95vh-140px)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Coupon Code */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Coupon Code *
                    </label>
                    <input
                      type="text"
                      value={formData.coupon_code}
                      onChange={(e) => setFormData({ ...formData, coupon_code: e.target.value.toUpperCase() })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.coupon_code ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="e.g., SAVE20, WELCOME10"
                    />
                    {errors.coupon_code && (
                      <p className="text-red-500 text-sm mt-1">{errors.coupon_code}</p>
                    )}
                  </div>

                  {/* Coupon Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Coupon Name *
                    </label>
                    <input
                      type="text"
                      value={formData.coupon_name}
                      onChange={(e) => setFormData({ ...formData, coupon_name: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.coupon_name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="e.g., 20% Off Sale, Welcome Discount"
                    />
                    {errors.coupon_name && (
                      <p className="text-red-500 text-sm mt-1">{errors.coupon_name}</p>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Optional description for the discount coupon"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Discount Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Discount Type *
                    </label>
                    <select
                       value={formData.discount_type}
                       onChange={(e) => setFormData({ ...formData, discount_type: e.target.value as 'percentage' | 'fixed_amount' | 'free_shipping' })}
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                       title="Select discount type"
                       aria-label="Select discount type"
                     >
                      <option value="percentage">Percentage Off</option>
                      <option value="fixed_amount">Fixed Amount Off</option>
                      <option value="free_shipping">Free Shipping</option>
                    </select>
                  </div>

                  {/* Discount Value */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Discount Value *
                    </label>
                    <div className="relative">
                      {formData.discount_type === 'fixed_amount' && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <span className="text-gray-500">$</span>
                        </div>
                      )}
                      <input
                        type="number"
                        step={formData.discount_type === 'percentage' ? '1' : '0.01'}
                        min="0"
                        max={formData.discount_type === 'percentage' ? '100' : undefined}
                        value={formData.discount_value}
                        onChange={(e) => setFormData({ ...formData, discount_value: e.target.value })}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                          formData.discount_type === 'fixed_amount' ? 'pl-8' : ''
                        } ${
                          errors.discount_value ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder={formData.discount_type === 'percentage' ? '20' : '10.00'}
                        disabled={formData.discount_type === 'free_shipping'}
                      />
                      {formData.discount_type === 'percentage' && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <span className="text-gray-500">%</span>
                        </div>
                      )}
                    </div>
                    {errors.discount_value && (
                      <p className="text-red-500 text-sm mt-1">{errors.discount_value}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Valid From */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Valid From *
                    </label>
                    <input
                      type="date"
                      value={formData.valid_from}
                      onChange={(e) => setFormData({ ...formData, valid_from: e.target.value })}
                      title="Select the start date for this discount"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.valid_from ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.valid_from && (
                      <p className="text-red-500 text-sm mt-1">{errors.valid_from}</p>
                    )}
                  </div>

                  {/* Valid Until */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Valid Until *
                    </label>
                    <input
                      type="date"
                      value={formData.valid_until}
                      onChange={(e) => setFormData({ ...formData, valid_until: e.target.value })}
                      title="Select the end date for this discount"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.valid_until ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    {errors.valid_until && (
                      <p className="text-red-500 text-sm mt-1">{errors.valid_until}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Minimum Order Amount */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Minimum Order Amount
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500">$</span>
                      </div>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.minimum_order_amount}
                        onChange={(e) => setFormData({ ...formData, minimum_order_amount: e.target.value })}
                        className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                          errors.minimum_order_amount ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="0.00"
                      />
                    </div>
                    {errors.minimum_order_amount && (
                      <p className="text-red-500 text-sm mt-1">{errors.minimum_order_amount}</p>
                    )}
                  </div>

                  {/* Maximum Discount Amount */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Maximum Discount Amount
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-500">$</span>
                      </div>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.maximum_discount_amount}
                        onChange={(e) => setFormData({ ...formData, maximum_discount_amount: e.target.value })}
                        className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                          errors.maximum_discount_amount ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Optional"
                      />
                    </div>
                    {errors.maximum_discount_amount && (
                      <p className="text-red-500 text-sm mt-1">{errors.maximum_discount_amount}</p>
                    )}
                  </div>

                  {/* Usage Limit */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Total Usage Limit
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.usage_limit}
                      onChange={(e) => setFormData({ ...formData, usage_limit: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        errors.usage_limit ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Unlimited"
                    />
                    {errors.usage_limit && (
                      <p className="text-red-500 text-sm mt-1">{errors.usage_limit}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {/* Usage Limit Per Customer */}
                   <div>
                     <label htmlFor="usage_limit_per_customer" className="block text-sm font-semibold text-gray-700 mb-3">
                       Usage Limit Per Customer *
                     </label>
                     <input
                       id="usage_limit_per_customer"
                       type="number"
                       min="1"
                       value={formData.usage_limit_per_customer}
                       onChange={(e) => setFormData({ ...formData, usage_limit_per_customer: e.target.value })}
                       className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                         errors.usage_limit_per_customer ? 'border-red-500' : 'border-gray-300'
                       }`}
                       placeholder="1"
                       title="Maximum number of times each customer can use this coupon"
                     />
                     {errors.usage_limit_per_customer && (
                       <p className="text-red-500 text-sm mt-1">{errors.usage_limit_per_customer}</p>
                     )}
                   </div>

                   {/* Active Status */}
                   <div>
                     <label className="block text-sm font-semibold text-gray-700 mb-3">
                       Status
                     </label>
                     <div className="flex items-center space-x-3 pt-3">
                       <input
                         type="checkbox"
                         id="is_active"
                         checked={formData.is_active}
                         onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                         className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                         title="Enable or disable this coupon"
                       />
                       <label htmlFor="is_active" className="text-sm text-gray-700">
                         Active (customers can use this coupon)
                       </label>
                     </div>
                   </div>
                 </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {editingDiscount ? 'Updating...' : 'Creating...'}
                      </>
                    ) : (
                      <span>{editingDiscount ? 'Update Coupon' : 'Create Coupon'}</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}