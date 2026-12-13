
const ORDER_STEPS = [
    'Pending',
    'Confirmed',
    'Preparing',
    'Delivered',
];

function OrderTracking({ status }) {
    if (status === 'Cancelled') {
        return (
            <div className="mt-5 rounded-lg bg-red-50 border border-red-200 p-4">
                <p className="font-semibold text-red-700">
                    Order Cancelled
                </p>
                <p className="text-sm text-red-600 mt-1">
                    This order has been cancelled.
                </p>
            </div>
        );
    }

    const currentStep = ORDER_STEPS.indexOf(status);
    const activeStep = currentStep === -1 ? 0 : currentStep;

    return (
        <div className="mt-5 border-t pt-5">
            <h3 className="font-semibold text-gray-800 mb-4">
                Order Tracking
            </h3>

            <div className="space-y-4">
              {ORDER_STEPS.map((step, index) => {
    const isCompleted = index < activeStep;
    const isCurrent = index === activeStep;

    return (
        <div key={step} className="flex items-center gap-3">
            <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
                    isCompleted
                        ? 'bg-green-500 text-white'
                        : isCurrent
                            ? 'bg-orange-500 text-white ring-4 ring-orange-100'
                            : 'bg-gray-200 text-gray-500'
                }`}
            >
                {isCompleted ? '✓' : index + 1}
            </div>

            <p
                className={`text-sm ${
                    isCompleted
                        ? 'font-medium text-green-700'
                        : isCurrent
                            ? 'font-bold text-orange-600'
                            : 'text-gray-400'
                }`}
            >
                {step}
            </p>

            {isCurrent && (
                <span className="ml-auto text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                    Current Status
                </span>
            )}

            {isCompleted && (
                <span className="ml-auto text-xs text-green-600">
                    Completed
                </span>
            )}
        </div>
    );
})}
            </div>
        </div>
    );
}

export default OrderTracking;
