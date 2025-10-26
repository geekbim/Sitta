let orders = JSON.parse(localStorage.getItem("sitta_orders")) || []
const materials = [
  { id: 1, name: "Matematika Dasar", code: "MAT-001", icon: "📐" },
  { id: 2, name: "Bahasa Indonesia", code: "BIN-001", icon: "📖" },
  { id: 3, name: "Bahasa Inggris", code: "BIG-001", icon: "🌍" },
  { id: 4, name: "Ilmu Pengetahuan Alam", code: "IPA-001", icon: "🔬" },
  { id: 5, name: "Ilmu Pengetahuan Sosial", code: "IPS-001", icon: "🗺️" },
  { id: 6, name: "Pendidikan Jasmani", code: "PJK-001", icon: "⚽" },
]

let currentEditingId = null

// ===== Utility Functions =====
function generateOrderNumber() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0")
  return `ORD-${year}${month}${day}-${random}`
}

function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" }
  return new Date(dateString).toLocaleDateString("id-ID", options)
}

function showAlert(message, type = "success") {
  const alertBox = document.getElementById("alertBox")
  const alert = document.createElement("div")
  alert.className = `alert alert-${type}`
  alert.innerHTML = `
        <span>${message}</span>
    `
  alertBox.appendChild(alert)

  setTimeout(() => {
    alert.style.animation = "slideInRight 0.3s ease reverse"
    setTimeout(() => alert.remove(), 300)
  }, 3000)
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

function validatePhone(phone) {
  const re = /^(\+62|0)[0-9]{9,12}$/
  return re.test(phone.replace(/[-\s]/g, ""))
}

// ===== Form Validation =====
function validateForm() {
  const form = document.getElementById("orderForm")
  const inputs = form.querySelectorAll(".form-input[required]")
  let isValid = true

  inputs.forEach((input) => {
    input.classList.remove("error")

    if (!input.value.trim()) {
      input.classList.add("error")
      isValid = false
    } else if (input.type === "email" && !validateEmail(input.value)) {
      input.classList.add("error")
      isValid = false
    } else if (input.id === "requesterPhone" && !validatePhone(input.value)) {
      input.classList.add("error")
      isValid = false
    }
  })

  if (!isValid) {
    showAlert("Mohon isi semua field dengan benar!", "error")
  }

  return isValid
}

// ===== Modal Functions =====
function openOrderModal(orderId = null) {
  const modal = document.getElementById("orderModal")
  const form = document.getElementById("orderForm")
  const modalTitle = document.getElementById("modalTitle")

  form.reset()
  currentEditingId = orderId

  if (orderId) {
    modalTitle.textContent = "Edit Pesanan"
    const order = orders.find((o) => o.id === orderId)
    if (order) {
      document.getElementById("orderNumber").value = order.orderNumber
      document.getElementById("orderDate").value = order.date
      document.getElementById("requesterName").value = order.requesterName
      document.getElementById("requesterEmail").value = order.requesterEmail
      document.getElementById("requesterPhone").value = order.requesterPhone
      document.getElementById("materialSelect").value = order.materialId
      document.getElementById("quantity").value = order.quantity
      document.getElementById("orderStatus").value = order.status
      document.getElementById("notes").value = order.notes
    }
  } else {
    modalTitle.textContent = "Buat Pesanan Baru"
    document.getElementById("orderNumber").value = generateOrderNumber()
    document.getElementById("orderDate").value = new Date().toISOString().split("T")[0]
  }

  modal.classList.add("active")
}

function closeOrderModal() {
  document.getElementById("orderModal").classList.remove("active")
  currentEditingId = null
}

function closeDetailModal() {
  document.getElementById("detailModal").classList.remove("active")
}

// ===== Order Management =====
function saveOrder(event) {
  event.preventDefault()

  if (!validateForm()) {
    return
  }

  const orderData = {
    orderNumber: document.getElementById("orderNumber").value,
    date: document.getElementById("orderDate").value,
    requesterName: document.getElementById("requesterName").value,
    requesterEmail: document.getElementById("requesterEmail").value,
    requesterPhone: document.getElementById("requesterPhone").value,
    materialId: Number.parseInt(document.getElementById("materialSelect").value),
    quantity: Number.parseInt(document.getElementById("quantity").value),
    status: document.getElementById("orderStatus").value,
    notes: document.getElementById("notes").value,
  }

  if (currentEditingId) {
    const index = orders.findIndex((o) => o.id === currentEditingId)
    if (index !== -1) {
      orders[index] = { ...orders[index], ...orderData }
      showAlert("Pesanan berhasil diperbarui!", "success")
    }
  } else {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      createdAt: new Date().toISOString(),
    }
    orders.push(newOrder)
    showAlert("Pesanan berhasil dibuat!", "success")
  }

  localStorage.setItem("sitta_orders", JSON.stringify(orders))
  closeOrderModal()
  renderOrders()
  updateDashboard()
}

function deleteOrder(orderId) {
  if (confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
    orders = orders.filter((o) => o.id !== orderId)
    localStorage.setItem("sitta_orders", JSON.stringify(orders))
    showAlert("Pesanan berhasil dihapus!", "success")
    renderOrders()
    updateDashboard()
  }
}

function viewOrderDetail(orderId) {
  const order = orders.find((o) => o.id === orderId)
  if (!order) return

  const material = materials.find((m) => m.id === order.materialId)
  const detailContent = document.getElementById("detailContent")

  detailContent.innerHTML = `
        <div class="detail-row">
            <span class="detail-label">No. Pesanan:</span>
            <span class="detail-value">${order.orderNumber}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Tanggal:</span>
            <span class="detail-value">${formatDate(order.date)}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Pemesan:</span>
            <span class="detail-value">${order.requesterName}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Email:</span>
            <span class="detail-value">${order.requesterEmail}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Telepon:</span>
            <span class="detail-value">${order.requesterPhone}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Bahan Ajar:</span>
            <span class="detail-value">${material ? material.name : "N/A"}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Jumlah:</span>
            <span class="detail-value">${order.quantity} unit</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Status:</span>
            <span class="detail-value"><span class="status-badge status-${order.status}">${order.status}</span></span>
        </div>
        ${
          order.notes
            ? `
        <div class="detail-row">
            <span class="detail-label">Catatan:</span>
            <span class="detail-value">${order.notes}</span>
        </div>
        `
            : ""
        }
        <div class="detail-actions">
            <button class="btn btn-info" onclick="openOrderModal(${orderId})">Edit</button>
            <button class="btn btn-danger" onclick="deleteOrder(${orderId})">Hapus</button>
        </div>
    `

  document.getElementById("detailModal").classList.add("active")
}

// ===== Rendering Functions =====
function renderOrders(filterStatus = "", searchTerm = "") {
  const tbody = document.getElementById("ordersTableBody")

  const filteredOrders = orders.filter((order) => {
    const matchStatus = !filterStatus || order.status === filterStatus
    const matchSearch =
      !searchTerm ||
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.requesterName.toLowerCase().includes(searchTerm.toLowerCase())
    return matchStatus && matchSearch
  })

  if (filteredOrders.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="7">Tidak ada pesanan yang sesuai.</td></tr>'
    renderOrdersForMobile(filterStatus, searchTerm)
    return
  }

  tbody.innerHTML = filteredOrders
    .map((order) => {
      const material = materials.find((m) => m.id === order.materialId)
      return `
            <tr>
                <td><strong>${order.orderNumber}</strong></td>
                <td>${formatDate(order.date)}</td>
                <td>${material ? material.name : "N/A"}</td>
                <td>${order.quantity}</td>
                <td>${order.requesterName}</td>
                <td><span class="status-badge status-${order.status}">${order.status}</span></td>
                <td>
                    <button class="btn btn-info" onclick="viewOrderDetail(${order.id})">Lihat</button>
                    <button class="btn btn-danger" onclick="deleteOrder(${order.id})">Hapus</button>
                </td>
            </tr>
        `
    })
    .join("")

  renderOrdersForMobile(filterStatus, searchTerm)
}

function renderOrdersForMobile(filterStatus = "", searchTerm = "") {
  const mobileView = document.getElementById("ordersMobileView")

  const filteredOrders = orders.filter((order) => {
    const matchStatus = !filterStatus || order.status === filterStatus
    const matchSearch =
      !searchTerm ||
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.requesterName.toLowerCase().includes(searchTerm.toLowerCase())
    return matchStatus && matchSearch
  })

  if (filteredOrders.length === 0) {
    mobileView.innerHTML =
      '<div style="text-align: center; padding: 2rem; color: var(--text-secondary);">Tidak ada pesanan yang sesuai.</div>'
    return
  }

  mobileView.innerHTML = filteredOrders
    .map((order) => {
      const material = materials.find((m) => m.id === order.materialId)
      return `
        <div class="order-card">
          <div class="order-card-header">
            <span class="order-card-number">${order.orderNumber}</span>
            <span class="status-badge status-${order.status}">${order.status}</span>
          </div>
          <div class="order-card-row">
            <span class="order-card-label">Tanggal:</span>
            <span class="order-card-value">${formatDate(order.date)}</span>
          </div>
          <div class="order-card-row">
            <span class="order-card-label">Bahan Ajar:</span>
            <span class="order-card-value">${material ? material.name : "N/A"}</span>
          </div>
          <div class="order-card-row">
            <span class="order-card-label">Jumlah:</span>
            <span class="order-card-value">${order.quantity} unit</span>
          </div>
          <div class="order-card-row">
            <span class="order-card-label">Pemesan:</span>
            <span class="order-card-value">${order.requesterName}</span>
          </div>
          <div class="order-card-actions">
            <button class="btn btn-info" onclick="viewOrderDetail(${order.id})">Lihat</button>
            <button class="btn btn-danger" onclick="deleteOrder(${order.id})">Hapus</button>
          </div>
        </div>
      `
    })
    .join("")
}

function renderMaterials() {
  const grid = document.getElementById("materialsGrid")
  grid.innerHTML = materials
    .map(
      (material) => `
        <div class="material-card">
            <div class="material-header">${material.icon}</div>
            <div class="material-body">
                <h3>${material.name}</h3>
                <div class="material-code">${material.code}</div>
                <button class="btn btn-primary" onclick="openOrderModal(); switchTab('orders')">Pesan Sekarang</button>
            </div>
        </div>
    `,
    )
    .join("")
}

function populateMaterialSelect() {
  const select = document.getElementById("materialSelect")
  select.innerHTML =
    '<option value="">-- Pilih Bahan Ajar --</option>' +
    materials.map((m) => `<option value="${m.id}">${m.name}</option>`).join("")
}

function updateDashboard() {
  const totalOrders = orders.length
  const completedOrders = orders.filter((o) => o.status === "completed").length
  const pendingOrders = orders.filter((o) => o.status === "pending").length
  const totalItems = orders.reduce((sum, o) => sum + o.quantity, 0)

  document.getElementById("totalOrders").textContent = totalOrders
  document.getElementById("completedOrders").textContent = completedOrders
  document.getElementById("pendingOrders").textContent = pendingOrders
  document.getElementById("totalItems").textContent = totalItems
}

// ===== Tab Navigation =====
function switchTab(tabName) {
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active")
  })
  document.querySelectorAll(".btn-nav").forEach((btn) => {
    btn.classList.remove("active")
  })

  document.getElementById(tabName).classList.add("active")
  document.querySelector(`[data-tab="${tabName}"]`).classList.add("active")
}

// ===== Event Listeners =====
document.addEventListener("DOMContentLoaded", () => {
  // Initialize
  renderOrders()
  renderMaterials()
  populateMaterialSelect()
  updateDashboard()

  // Tab Navigation
  const hamburgerBtn = document.getElementById("hamburgerBtn")
  const navMenu = document.getElementById("navMenu")

  hamburgerBtn.addEventListener("click", () => {
    hamburgerBtn.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  document.querySelectorAll(".btn-nav").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      hamburgerBtn.classList.remove("active")
      navMenu.classList.remove("active")
      switchTab(e.target.dataset.tab)
    })
  })

  // Modal Controls
  document.getElementById("btnNewOrder").addEventListener("click", () => openOrderModal())
  document.getElementById("btnNewOrder2").addEventListener("click", () => openOrderModal())
  document.getElementById("btnCloseModal").addEventListener("click", closeOrderModal)
  document.getElementById("btnCancelForm").addEventListener("click", closeOrderModal)
  document.getElementById("btnCloseDetail").addEventListener("click", closeDetailModal)

  // Form Submission
  document.getElementById("orderForm").addEventListener("submit", saveOrder)

  // Filter and Search
  document.getElementById("searchInput").addEventListener("input", (e) => {
    const status = document.getElementById("statusFilter").value
    renderOrders(status, e.target.value)
  })

  document.getElementById("statusFilter").addEventListener("change", (e) => {
    const search = document.getElementById("searchInput").value
    renderOrders(e.target.value, search)
  })

  // Close modal when clicking outside
  document.getElementById("orderModal").addEventListener("click", (e) => {
    if (e.target.id === "orderModal") closeOrderModal()
  })

  document.getElementById("detailModal").addEventListener("click", (e) => {
    if (e.target.id === "detailModal") closeDetailModal()
  })
})
