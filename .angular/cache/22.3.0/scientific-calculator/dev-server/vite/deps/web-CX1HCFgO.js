import { t as WebPlugin } from "./dist-BH8GQ6wX.js";
import { ImpactStyle, NotificationType } from "./@capacitor_haptics.js";
import { t as _asyncToGenerator } from "./asyncToGenerator-Byb5jPv1.js";
// node_modules/@capacitor/haptics/dist/esm/web.js
var HapticsWeb = class extends WebPlugin {
	constructor() {
		super(...arguments);
		this.selectionStarted = false;
	}
	impact(options) {
		var _this = this;
		return _asyncToGenerator(function* () {
			const pattern = _this.patternForImpact(options === null || options === void 0 ? void 0 : options.style);
			_this.vibrateWithPattern(pattern);
		})();
	}
	notification(options) {
		var _this2 = this;
		return _asyncToGenerator(function* () {
			const pattern = _this2.patternForNotification(options === null || options === void 0 ? void 0 : options.type);
			_this2.vibrateWithPattern(pattern);
		})();
	}
	vibrate(options) {
		var _this3 = this;
		return _asyncToGenerator(function* () {
			const duration = (options === null || options === void 0 ? void 0 : options.duration) || 300;
			_this3.vibrateWithPattern([duration]);
		})();
	}
	selectionStart() {
		var _this4 = this;
		return _asyncToGenerator(function* () {
			_this4.selectionStarted = true;
		})();
	}
	selectionChanged() {
		var _this5 = this;
		return _asyncToGenerator(function* () {
			if (_this5.selectionStarted) _this5.vibrateWithPattern([70]);
		})();
	}
	selectionEnd() {
		var _this6 = this;
		return _asyncToGenerator(function* () {
			_this6.selectionStarted = false;
		})();
	}
	patternForImpact(style = ImpactStyle.Heavy) {
		if (style === ImpactStyle.Medium) return [43];
		else if (style === ImpactStyle.Light) return [20];
		return [61];
	}
	patternForNotification(type = NotificationType.Success) {
		if (type === NotificationType.Warning) return [
			30,
			40,
			30,
			50,
			60
		];
		else if (type === NotificationType.Error) return [
			27,
			45,
			50
		];
		return [
			35,
			65,
			21
		];
	}
	vibrateWithPattern(pattern) {
		if (navigator.vibrate) navigator.vibrate(pattern);
		else throw this.unavailable("Browser does not support the vibrate API");
	}
};
export { HapticsWeb };
