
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
                    const completed = index <= activeStep;

                    return (
                        <div key={step} className="flex items-center gap-3">
                            <div
                                className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold ${
                                    completed
                                        ? 'bg-green-500 text-white'
                                        : 'bg-gray-200 text-gray-500'
                                }`}
                            >
                                {completed ? '✓' : index + 1}
                            </div>

                            <p
                                className={`text-sm ${
                                    completed
                                        ? 'font-semibold text-green-700'
                                        : 'text-gray-400'
                                }`}
                            >
                                {step}
                            </p>

                            {index === activeStep && (
                                <span className="text-xs text-orange-600 ml-auto">
                                    Current status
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
