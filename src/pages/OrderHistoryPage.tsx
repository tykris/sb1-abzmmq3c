import React, { useState } from 'react';
import { Package, ChevronDown, ChevronRight, MapPin, Truck, CheckCircle, Clock, X } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface OrderItem {
  id: string;
  productName: string;
  brand: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
  image: string;
}

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export const OrderHistoryPage: React.FC = () => {
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const mockOrders: Order[] = [
    {
      id: 'ord-1',
      orderNumber: 'ORD-20251016-000001',
      date: '2025-10-15T14:30:00Z',
      status: 'shipped',
      items: [
        {
          id: 'item-1',
          productName: 'Classic Leather Loafers',
          brand: 'Prada',
          price: 890,
          quantity: 1,
          size: '10',
          color: 'Black',
          image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg'
        },
        {
          id: 'item-2',
          productName: 'Silk Pocket Square',
          brand: 'Hermès',
          price: 195,
          quantity: 2,
          image: 'https://images.pexels.com/photos/1261820/pexels-photo-1261820.jpeg'
        }
      ],
      subtotal: 1280,
      tax: 102.40,
      shipping: 0,
      total: 1382.40,
      shippingAddress: {
        name: 'John Doe',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zip: '10001'
      },
      trackingNumber: '1Z999AA10123456784',
      estimatedDelivery: '2025-10-18'
    },
    {
      id: 'ord-2',
      orderNumber: 'ORD-20251016-000002',
      date: '2025-10-10T09:15:00Z',
      status: 'delivered',
      items: [
        {
          id: 'item-3',
          productName: 'Designer Sunglasses',
          brand: 'Ray-Ban',
          price: 210,
          quantity: 1,
          image: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg'
        }
      ],
      subtotal: 210,
      tax: 16.80,
      shipping: 9.99,
      total: 236.79,
      shippingAddress: {
        name: 'John Doe',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zip: '10001'
      },
      trackingNumber: '1Z999AA10123456785',
      estimatedDelivery: '2025-10-13'
    },
    {
      id: 'ord-3',
      orderNumber: 'ORD-20251016-000003',
      date: '2025-10-14T16:45:00Z',
      status: 'processing',
      items: [
        {
          id: 'item-4',
          productName: 'Minimalist Watch',
          brand: 'Daniel Wellington',
          price: 199,
          quantity: 1,
          image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg'
        }
      ],
      subtotal: 199,
      tax: 15.92,
      shipping: 0,
      total: 214.92,
      shippingAddress: {
        name: 'John Doe',
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zip: '10001'
      },
      estimatedDelivery: '2025-10-20'
    }
  ];

  const toggleOrder = (orderId: string) => {
    const newExpanded = new Set(expandedOrders);
    if (newExpanded.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
    }
    setExpandedOrders(newExpanded);
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-400" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'cancelled':
        return <X className="w-5 h-5 text-red-400" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'processing':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'shipped':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'delivered':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'cancelled':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
    }
  };

  const filteredOrders = filterStatus === 'all'
    ? mockOrders
    : mockOrders.filter(order => order.status === filterStatus);

  return (
    <div className="min-h-screen bg-black">
      <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-light text-white mb-1">Order History</h1>
          <p className="text-white/60 text-sm">Track and manage your orders</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 pb-32">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              filterStatus === 'all'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            All Orders
          </button>
          <button
            onClick={() => setFilterStatus('processing')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              filterStatus === 'processing'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Processing
          </button>
          <button
            onClick={() => setFilterStatus('shipped')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              filterStatus === 'shipped'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Shipped
          </button>
          <button
            onClick={() => setFilterStatus('delivered')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
              filterStatus === 'delivered'
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Delivered
          </button>
        </div>

        {filteredOrders.length === 0 ? (
          <Card padding="lg" className="text-center">
            <Package className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No orders found</h3>
            <p className="text-white/60 mb-6">Try adjusting your filters or start shopping!</p>
            <Button variant="primary">Start Shopping</Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const isExpanded = expandedOrders.has(order.id);

              return (
                <Card key={order.id} padding="lg">
                  <div
                    className="flex items-start justify-between cursor-pointer"
                    onClick={() => toggleOrder(order.id)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white">{order.orderNumber}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                        <span>Placed: {new Date(order.date).toLocaleDateString()}</span>
                        <span>{order.items.length} item(s)</span>
                        <span className="text-white font-semibold">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-white" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-white" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-white/10 space-y-6">
                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex gap-4">
                            <img
                              src={item.image}
                              alt={item.productName}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-white">{item.productName}</h4>
                              <p className="text-sm text-white/60">{item.brand}</p>
                              {item.size && <p className="text-sm text-white/60">Size: {item.size}</p>}
                              {item.color && <p className="text-sm text-white/60">Color: {item.color}</p>}
                              <p className="text-sm text-white/60">Qty: {item.quantity}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-white">${item.price.toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Shipping Address
                          </h4>
                          <div className="text-sm text-white/60 space-y-1">
                            <p>{order.shippingAddress.name}</p>
                            <p>{order.shippingAddress.address}</p>
                            <p>
                              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                              {order.shippingAddress.zip}
                            </p>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-3">Order Summary</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-white/60">
                              <span>Subtotal</span>
                              <span>${order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-white/60">
                              <span>Tax</span>
                              <span>${order.tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-white/60">
                              <span>Shipping</span>
                              <span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-white/10 font-semibold text-white">
                              <span>Total</span>
                              <span>${order.total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {order.trackingNumber && (
                        <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-white/60 mb-1">Tracking Number</p>
                              <p className="font-mono text-white">{order.trackingNumber}</p>
                              {order.estimatedDelivery && (
                                <p className="text-sm text-white/60 mt-2">
                                  Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                            <Button variant="outline" size="sm">
                              Track Package
                            </Button>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-3">
                        <Button variant="outline" size="sm">
                          View Receipt
                        </Button>
                        <Button variant="outline" size="sm">
                          Get Help
                        </Button>
                        {order.status === 'delivered' && (
                          <Button variant="primary" size="sm">
                            Leave Review
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
