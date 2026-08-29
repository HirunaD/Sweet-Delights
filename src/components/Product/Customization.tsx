import { CAKE_SIZES, CAKE_FLAVORS, MAX_MESSAGE_LENGTH } from "../../constants/customization";
import { formatCurrency } from "../../utils/format";

interface CustomizationProps {
  size: string;
  flavor: string;
  message: string;
  onSizeChange: (size: string) => void;
  onFlavorChange: (flavor: string) => void;
  onMessageChange: (message: string) => void;
}

const Customization = ({
  size,
  flavor,
  message,
  onSizeChange,
  onFlavorChange,
  onMessageChange,
}: CustomizationProps) => {
  return (
    <div className="space-y-5 mb-6 text-left">
      {/* Size */}
      <div>
        <p className="font-semibold mb-2">Size</p>
        <div className="flex flex-wrap gap-2">
          {CAKE_SIZES.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => onSizeChange(option.label)}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                size === option.label
                  ? "bg-yellow-500 text-black border-yellow-500"
                  : "bg-transparent border-gray-400 hover:border-yellow-500"
              }`}
            >
              {option.label}
              {option.priceModifier > 0 && (
                <span className="block text-xs opacity-80">
                  +{formatCurrency(option.priceModifier)}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Flavor */}
      <div>
        <p className="font-semibold mb-2">Flavor</p>
        <div className="flex flex-wrap gap-2">
          {CAKE_FLAVORS.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => onFlavorChange(option.label)}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                flavor === option.label
                  ? "bg-yellow-500 text-black border-yellow-500"
                  : "bg-transparent border-gray-400 hover:border-yellow-500"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Message / topper */}
      <div>
        <label htmlFor="cake-message" className="font-semibold mb-2 block">
          Message on cake{" "}
          <span className="font-normal opacity-80">(optional)</span>
        </label>
        <input
          id="cake-message"
          type="text"
          value={message}
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={(e) => onMessageChange(e.target.value)}
          placeholder="e.g. Happy Birthday Amaya!"
          className="w-full px-4 py-2 rounded-lg text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <p className="text-xs text-right opacity-70 mt-1">
          {message.length}/{MAX_MESSAGE_LENGTH}
        </p>
      </div>
    </div>
  );
};

export default Customization;
