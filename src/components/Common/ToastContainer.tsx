import { FiCheckCircle, FiXCircle, FiInfo, FiX } from "react-icons/fi";
import { Toast } from "../../context/toastContext";

const config = {
  success: { icon: FiCheckCircle, bar: "bg-green-500" },
  error: { icon: FiXCircle, bar: "bg-red-500" },
  info: { icon: FiInfo, bar: "bg-blue-500" },
};

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: number) => void;
}

const ToastContainer = ({ toasts, onDismiss }: ToastContainerProps) => {
  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 w-[calc(100vw-2rem)] sm:w-80">
      {toasts.map((toast) => {
        const { icon: Icon, bar } = config[toast.type];
        return (
          <div
            key={toast.id}
            role="alert"
            className="flex items-center gap-3 bg-white shadow-lg rounded-lg overflow-hidden animate-[slideIn_0.2s_ease-out]"
          >
            <div className={`w-1.5 self-stretch ${bar}`} />
            <Icon
              className={
                toast.type === "success"
                  ? "text-green-500"
                  : toast.type === "error"
                  ? "text-red-500"
                  : "text-blue-500"
              }
              size={20}
            />
            <p className="flex-1 py-3 text-sm text-gray-800">{toast.message}</p>
            <button
              onClick={() => onDismiss(toast.id)}
              className="pr-3 text-gray-400 hover:text-gray-700"
              aria-label="Dismiss notification"
            >
              <FiX size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
