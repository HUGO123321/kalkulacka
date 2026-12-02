import { t as WebPlugin } from "./dist-BH8GQ6wX.js";
import { t as _asyncToGenerator } from "./asyncToGenerator-Byb5jPv1.js";
// node_modules/@capacitor/preferences/dist/esm/web.js
var PreferencesWeb = class extends WebPlugin {
	constructor() {
		super(...arguments);
		this.group = "CapacitorStorage";
	}
	configure({ group }) {
		var _this = this;
		return _asyncToGenerator(function* () {
			if (typeof group === "string") _this.group = group;
		})();
	}
	get(options) {
		var _this2 = this;
		return _asyncToGenerator(function* () {
			return { value: _this2.impl.getItem(_this2.applyPrefix(options.key)) };
		})();
	}
	set(options) {
		var _this3 = this;
		return _asyncToGenerator(function* () {
			_this3.impl.setItem(_this3.applyPrefix(options.key), options.value);
		})();
	}
	remove(options) {
		var _this4 = this;
		return _asyncToGenerator(function* () {
			_this4.impl.removeItem(_this4.applyPrefix(options.key));
		})();
	}
	keys() {
		var _this5 = this;
		return _asyncToGenerator(function* () {
			return { keys: _this5.rawKeys().map((k) => k.substring(_this5.prefix.length)) };
		})();
	}
	clear() {
		var _this6 = this;
		return _asyncToGenerator(function* () {
			for (const key of _this6.rawKeys()) _this6.impl.removeItem(key);
		})();
	}
	migrate() {
		var _this7 = this;
		return _asyncToGenerator(function* () {
			var _a;
			const migrated = [];
			const existing = [];
			const oldprefix = "_cap_";
			const keys = Object.keys(_this7.impl).filter((k) => k.indexOf(oldprefix) === 0);
			for (const oldkey of keys) {
				const key = oldkey.substring(5);
				const value = (_a = _this7.impl.getItem(oldkey)) !== null && _a !== void 0 ? _a : "";
				const { value: currentValue } = yield _this7.get({ key });
				if (typeof currentValue === "string") existing.push(key);
				else {
					yield _this7.set({
						key,
						value
					});
					migrated.push(key);
				}
			}
			return {
				migrated,
				existing
			};
		})();
	}
	removeOld() {
		var _this8 = this;
		return _asyncToGenerator(function* () {
			const oldprefix = "_cap_";
			const keys = Object.keys(_this8.impl).filter((k) => k.indexOf(oldprefix) === 0);
			for (const oldkey of keys) _this8.impl.removeItem(oldkey);
		})();
	}
	get impl() {
		return window.localStorage;
	}
	get prefix() {
		return this.group === "NativeStorage" ? "" : `${this.group}.`;
	}
	rawKeys() {
		return Object.keys(this.impl).filter((k) => k.indexOf(this.prefix) === 0);
	}
	applyPrefix(key) {
		return this.prefix + key;
	}
};
export { PreferencesWeb };
