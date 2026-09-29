import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingBag, FiInfo, FiX } from "react-icons/fi";
import type { Order } from "../../types/order";

interface Props {
    notifications: Order[];
    onClose: (id: string) => void;
    onView: (order: Order) => void;
}

/**
 * OrderNotificationToast
 * Premium stacked notification system for new orders
 */
export default function OrderNotificationToast({ notifications, onClose, onView }: Props) {
    if (notifications.length === 0) return null;

    return (
        <div className="fixed top-4 right-4 z-200 flex flex-col gap-2.5 w-full max-w-[16rem] pointer-events-none">
            <AnimatePresence mode="popLayout">
                {notifications.map((order) => (
                    <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, x: 100, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
                        exit={{ opacity: 0, x: 100, scale: 0.9, transition: { duration: 0.3 } }}
                        className="w-full bg-white border border-gray-100 shadow-premium rounded-2xl overflow-hidden pointer-events-auto flex flex-col group backdrop-blur-xl bg-opacity-95"
                    >
                        <div className="p-3.5 flex items-start gap-2.5">
                            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                                <FiShoppingBag size={18} className="animate-bounce" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-[13px] font-black text-gray-900 font-['Cairo'] tracking-tight">طلب جديد! 🔔</h3>
                                    <button
                                        onClick={() => onClose(order.id)}
                                        className="text-gray-400 hover:text-secondary p-0.5 -m-0.5 transition-colors"
                                    >
                                        <FiX size={14} />
                                    </button>
                                </div>

                                <p className="text-xl font-black text-primary tracking-tighter mt-0.5">
                                    {order.orderId}
                                </p>

                                <div className="flex items-center gap-2 mt-1.5">
                                    <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${order.orderType === 'in' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                                        {order.orderType === 'in' ? 'داخل المطعم 🍽️' : 'تيك أواي 🥡'}
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-400 truncate max-w-[100px]">
                                        {order.customer?.name}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="px-3.5 pb-3.5">
                            <button
                                onClick={() => {
                                    onView(order);
                                    onClose(order.id);
                                }}
                                className="w-full py-2 bg-gray-50 hover:bg-primary text-gray-900 hover:text-white rounded-xl text-[11px] font-black transition-all flex items-center justify-center gap-2 border border-gray-100 hover:border-primary shadow-soft hover:shadow-lg hover:shadow-primary/20"
                            >
                                <FiInfo size={14} />
                                عرض تفاصيل الطلب
                            </button>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
