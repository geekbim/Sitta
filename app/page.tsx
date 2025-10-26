"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Sidebar from "@/components/sidebar"
import Dashboard from "@/components/dashboard"
import OrdersTab from "@/components/orders-tab"
import MaterialsTab from "@/components/materials-tab"
import OrderModal from "@/components/order-modal"

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [orders, setOrders] = useState([])
  const [editingOrder, setEditingOrder] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Load orders from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem("sitta_orders")
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
  }, [])

  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem("sitta_orders", JSON.stringify(orders))
  }, [orders])

  const handleAddOrder = (orderData) => {
    if (editingOrder) {
      setOrders(orders.map((o) => (o.id === editingOrder.id ? { ...orderData, id: editingOrder.id } : o)))
      setEditingOrder(null)
    } else {
      setOrders([...orders, { ...orderData, id: Date.now() }])
    }
    setIsModalOpen(false)
  }

  const handleDeleteOrder = (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
      setOrders(orders.filter((o) => o.id !== id))
    }
  }

  const handleEditOrder = (order) => {
    setEditingOrder(order)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingOrder(null)
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />

        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            {activeTab === "dashboard" && <Dashboard orders={orders} />}
            {activeTab === "orders" && (
              <OrdersTab
                orders={orders}
                onAddOrder={() => setIsModalOpen(true)}
                onEditOrder={handleEditOrder}
                onDeleteOrder={handleDeleteOrder}
              />
            )}
            {activeTab === "materials" && <MaterialsTab />}
          </div>
        </main>
      </div>

      {isModalOpen && <OrderModal onClose={handleCloseModal} onSubmit={handleAddOrder} editingOrder={editingOrder} />}
    </div>
  )
}
