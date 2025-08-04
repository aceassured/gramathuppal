import React from "react";

const PopupModal = ({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: () => void;
}) => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-md mx-auto">
        <div className="relative p-6 bg-white shadow-xl rounded-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            type="button"
            className="absolute top-3 right-2.5 text-gray-400 hover:text-gray-600 transition"
          >
            <svg
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1l6 6m0 0l6 6M7 7l6-6M7 7l-6 6"
              />
            </svg>
            <span className="sr-only">Close modal</span>
          </button>

          {/* Content */}
          <div className="text-center">
            <svg
              className="w-12 h-12 mx-auto mb-4 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <h3 className="mb-5 text-lg font-semibold text-black">
              Are you sure you want to Logout?
            </h3>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={onConfirm}
                type="button"
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#39823E] rounded-lg hover:bg-[#2e6a30]"
              >
                Yes, I'm sure
              </button>
              <button
                onClick={onClose}
                type="button"
                className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                No, cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupModal;
