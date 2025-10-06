// Main JavaScript file for E-Shop

// Update cart quantity via AJAX
function updateQuantity(productId, newQuantity) {
  if (newQuantity < 1) {
    if (confirm('Remove this item from cart?')) {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = `/cart/remove/${productId}`;
      document.body.appendChild(form);
      form.submit();
    }
    return;
  }

  fetch(`/cart/update/${productId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ quantity: newQuantity })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      location.reload();
    } else {
      alert('Error updating cart');
    }
  })
  .catch(err => {
    console.error(err);
    alert('Error updating cart');
  });
}

// Load cart count on page load
document.addEventListener('DOMContentLoaded', function() {
  // Update cart count badge if user is authenticated
  const cartBadge = document.getElementById('cart-count');
  if (cartBadge) {
    updateCartCount();
  }

  // Auto-dismiss alerts after 5 seconds
  const alerts = document.querySelectorAll('.alert');
  alerts.forEach(alert => {
    setTimeout(() => {
      const bsAlert = new bootstrap.Alert(alert);
      bsAlert.close();
    }, 5000);
  });

  // Smooth scroll to top button
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
      } else {
        scrollTopBtn.style.display = 'none';
      }
    });

    scrollTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// Update cart count badge
function updateCartCount() {
  // This would typically make an AJAX call to get the cart count
  // For now, we'll just set it based on the cart items on the page
  const cartBadge = document.getElementById('cart-count');
  if (cartBadge && window.location.pathname.includes('/cart')) {
    const cartItems = document.querySelectorAll('.cart-item');
    let totalCount = 0;
    cartItems.forEach(item => {
      const quantityInput = item.querySelector('input[type="number"]');
      if (quantityInput) {
        totalCount += parseInt(quantityInput.value) || 0;
      }
    });
    cartBadge.textContent = totalCount;
  }
}

// Form validation
(function () {
  'use strict'

  // Fetch all forms that need validation
  const forms = document.querySelectorAll('.needs-validation');

  // Loop over them and prevent submission
  Array.from(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });
})();

// Image preview for file uploads
function previewImage(input, previewId) {
  const preview = document.getElementById(previewId);
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// Confirm delete actions
function confirmDelete(message) {
  return confirm(message || 'Are you sure you want to delete this item?');
}

// Toast notifications (if needed)
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast align-items-center text-white bg-${type} border-0`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  toast.setAttribute('aria-atomic', 'true');
  
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">
        ${message}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  
  const container = document.getElementById('toast-container');
  if (container) {
    container.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast after it's hidden
    toast.addEventListener('hidden.bs.toast', function () {
      toast.remove();
    });
  }
}

// Admin: Update order status
function updateOrderStatus(orderId, status) {
  fetch(`/admin/orders/${orderId}/status`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ status })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      showToast('Order status updated successfully', 'success');
      setTimeout(() => location.reload(), 1000);
    } else {
      showToast('Error updating order status', 'danger');
    }
  })
  .catch(err => {
    console.error(err);
    showToast('Error updating order status', 'danger');
  });
}

// Search functionality
const searchForm = document.querySelector('form[action="/products"]');
if (searchForm) {
  const searchInput = searchForm.querySelector('input[name="search"]');
  if (searchInput) {
    // Clear search on ESC key
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        this.value = '';
      }
    });
  }
}

// Lazy loading images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  const lazyImages = document.querySelectorAll('img.lazy');
  lazyImages.forEach(img => imageObserver.observe(img));
}
